import { decideAccess } from '../domain/accessPolicy'
import { resolveContexts } from '../domain/accountAccess'
import { evaluateSpecificFreight, validateFreightNeed } from '../domain/freightNeed'
import type { NeedDraft } from '../domain/freightNeed'
import { providerKey } from '../domain/providerReference'
import type { ProviderReference } from '../domain/providerReference'
import type { FreightModality } from '../domain/autonomousProvider'
import { estimateTariff } from '../domain/tariff'
import type { VehicleType } from '../domain/vehicle'
import { readAccessAssignments } from '../repositories/accessAssignmentRepository'
import { activeContextRepository } from '../repositories/activeContextRepository'
import { organizationRepository } from '../repositories/organizationRepository'
import { sessionRepository } from '../repositories/sessionRepository'
import { readAccountNames } from '../repositories/userRepository'
import { collectReadiness, readFact, readProviderFacts } from './providerFacts'
import type { ReadinessScope } from './providerFacts'
import { resolveSimulatedDistance } from './simulatedDistance'

const byName = new Intl.Collator('pt-BR')
type SearchCandidate = {
  provider: ProviderReference
  name: string
  type: ProviderReference['kind']
  modality: FreightModality
  category: VehicleType
  territory: 'bothEndpoints'
  availability: 'notVerified'
  estimate: {
    tariffId: string; tariffRevision: number; minimumFareCents: number; ratePerKilometerCents: number
    currency: 'BRL'; originId: string; destinationId: string; routeId: string; catalogVersion: string
    source: 'simulated'; meters: number; cents: number; rule: 'DEC-049'; evaluatedAt: string
  }
}

export function searchProviders(expectedUserId: string, draft: NeedDraft, date = new Date()) {
  try {
    const session = sessionRepository.read()
    if (session?.userId !== expectedUserId) return { kind: 'denied' } as const
    const accounts = readAccountNames()
    const assignments = readAccessAssignments()
    if (!Array.isArray(assignments)) return { kind: 'unavailable' } as const
    const selection = activeContextRepository.read()
    const contexts = resolveContexts(expectedUserId, assignments)
    const activeContext = selection?.userId === expectedUserId && selection.contextKey === 'client'
      ? contexts.find(({ kind }) => kind === 'client') ?? null
      : null
    const user = accounts.has(expectedUserId) ? { id: expectedUserId } : null
    if (decideAccess({ user, access: { contexts, activeContext } }, { capabilities: ['accessClient'] }).kind !== 'allowed') {
      return { kind: 'denied' } as const
    }
    const validated = validateFreightNeed(draft, date)
    if (validated.kind === 'invalid') return validated
    const { need } = validated
    const route = resolveSimulatedDistance(need.originId, need.destinationId)
    if (route.kind !== 'resolved') return { kind: 'distanceError', reason: route.kind } as const

    const sources = readProviderFacts()
    const organizations = readFact(() => organizationRepository.read())
    let incomplete = organizations.kind === 'unavailable' || sources.store.kind === 'unavailable'
    const providers: (ReadinessScope & { name: string })[] = []
    const isCommon = (id: string) => accounts.has(id) && resolveContexts(id, assignments).some(({ kind }) => kind === 'client')
    if (sources.store.kind === 'known') {
      for (const row of sources.store.value.autonomousRegistrations) {
        const name = accounts.get(row.userId)
        if (!name) incomplete = true
        else if (isCommon(row.userId)) providers.push({
          provider: { kind: 'autonomous', providerId: row.id }, userId: row.userId,
          intendedModalities: row.intendedModalities, name,
        })
      }
    }
    if (organizations.kind === 'known') {
      const owners = new Map(organizations.value.responsibilities.map((row) => [row.organizationId, row.userId]))
      for (const row of organizations.value.organizations) {
        const userId = owners.get(row.id)
        if (!userId || !accounts.has(userId)) incomplete = true
        else if (isCommon(userId)) providers.push({
          provider: { kind: row.kind, organizationId: row.id }, userId,
          intendedModalities: row.intendedModalities, name: row.tradeName || row.legalName,
        })
      }
    }

    const candidates: SearchCandidate[] = []
    let unavailableEstimates = 0
    for (const provider of providers) {
      if (!provider.intendedModalities.includes(need.modality)) continue
      const { facts, vehicles, regions, tariffs } = collectReadiness(provider, sources)
      const categories = evaluateSpecificFreight(need, route, facts, regions, vehicles, date)
      for (const category of categories) {
        if (category.state === 'excluded') continue
        if (category.state === 'inconclusive' || tariffs.kind !== 'known') {
          incomplete = true
          continue
        }
        const tariff = tariffs.value.find((row) => row.status === 'active' && row.modality === need.modality && row.vehicleType === category.type)
        if (!tariff) continue
        const price = estimateTariff(tariff, route.meters)
        if (price.kind !== 'estimated') {
          unavailableEstimates += 1
          continue
        }
        candidates.push({
          provider: provider.provider, name: provider.name, type: provider.provider.kind,
          modality: need.modality, category: category.type, territory: 'bothEndpoints', availability: 'notVerified',
          estimate: {
            tariffId: tariff.id, tariffRevision: tariff.revision, minimumFareCents: tariff.minimumFareCents,
            ratePerKilometerCents: tariff.ratePerKilometerCents, currency: tariff.currency,
            originId: route.originId, destinationId: route.destinationId, routeId: route.routeId,
            catalogVersion: route.version, source: route.source, meters: route.meters, cents: price.cents,
            rule: 'DEC-049', evaluatedAt: date.toISOString(),
          },
        })
      }
    }
    candidates.sort((a, b) => a.estimate.cents - b.estimate.cents || byName.compare(a.name, b.name)
      || providerKey(a.provider).localeCompare(providerKey(b.provider)))
    return { kind: 'searched', candidates, incomplete, unavailableEstimates } as const
  } catch {
    return { kind: 'unavailable' } as const
  }
}
