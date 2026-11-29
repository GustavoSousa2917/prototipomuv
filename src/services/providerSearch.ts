import { ratingStats } from '../domain/freightAftercare'
import { freightRequestRepository } from '../repositories/freightRequestRepository'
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
export type SearchCandidate = {
  rating?: { average: number; count: number }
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

export type SelectionReference = Pick<SearchCandidate, 'provider' | 'modality' | 'category'>

export function selectionKey(reference: SelectionReference) {
  return JSON.stringify([providerKey(reference.provider), reference.modality, reference.category])
}

type QuotedTerms = Pick<SearchCandidate['estimate'], 'meters' | 'cents' | 'currency'>

export function sameQuotedTerms(left: QuotedTerms, right: QuotedTerms) {
  return left.meters === right.meters && left.cents === right.cents && left.currency === right.currency
}

export function sameQuoteReference(left: SearchCandidate['estimate'], right: SearchCandidate['estimate']) {
  return sameQuotedTerms(left, right)
    && left.tariffId === right.tariffId && left.tariffRevision === right.tariffRevision
    && left.minimumFareCents === right.minimumFareCents && left.ratePerKilometerCents === right.ratePerKilometerCents
    && left.originId === right.originId && left.destinationId === right.destinationId
    && left.routeId === right.routeId && left.catalogVersion === right.catalogVersion
    && left.source === right.source && left.rule === right.rule
}

function readCommercialClient(expectedUserId: string) {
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
  const name = accounts.get(expectedUserId)
  const user = name === undefined ? null : { id: expectedUserId }
  if (name === undefined || decideAccess({ user, access: { contexts, activeContext } }, { capabilities: ['accessClient'] }).kind !== 'allowed') {
    return { kind: 'denied' } as const
  }
  return { kind: 'authorized', name, accounts, assignments } as const
}

export function authorizeCommercialClient(expectedUserId: string) {
  try {
    const access = readCommercialClient(expectedUserId)
    return access.kind === 'authorized' ? { kind: 'authorized', name: access.name } as const : access
  } catch {
    return { kind: 'unavailable' } as const
  }
}

function evaluateSearch(expectedUserId: string, draft: NeedDraft, date: Date, target?: SelectionReference) {
  try {
    const access = readCommercialClient(expectedUserId)
    if (access.kind !== 'authorized') return access
    const { accounts, assignments } = access
    const validated = validateFreightNeed(draft, date)
    if (validated.kind === 'invalid') return validated
    const { need } = validated
    const route = resolveSimulatedDistance(need.originId, need.destinationId)
    if (route.kind !== 'resolved') return { kind: 'distanceError', reason: route.kind } as const

    const reviews = readFact(() => ratingStats(freightRequestRepository.read()))
    const sources = readProviderFacts()
    const organizations = readFact(() => organizationRepository.read())
    const enumerationIncomplete = organizations.kind === 'unavailable' || sources.store.kind === 'unavailable'
    let incomplete = enumerationIncomplete
    let targetUncertain = target?.provider.kind === 'autonomous'
      ? sources.store.kind === 'unavailable' : organizations.kind === 'unavailable'
    let targetEstimateUnavailable = false
    const uncertainCategories = new Set<VehicleType>()
    const unavailableCategories = new Set<VehicleType>()
    const matchesTarget = (provider: ProviderReference) => target && providerKey(provider) === providerKey(target.provider)
    let unknownRegistration = enumerationIncomplete
    const providers: (ReadinessScope & { name: string })[] = []
    const isCommon = (id: string) => accounts.has(id) && resolveContexts(id, assignments).some(({ kind }) => kind === 'client')
    if (sources.store.kind === 'known') {
      for (const row of sources.store.value.autonomousRegistrations) {
        const name = accounts.get(row.userId)
        if (!name) {
          incomplete = unknownRegistration = true
          if (matchesTarget({ kind: 'autonomous', providerId: row.id })) targetUncertain = true
        }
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
        if (!userId || !accounts.has(userId)) {
          incomplete = unknownRegistration = true
          if (matchesTarget({ kind: row.kind, organizationId: row.id })) targetUncertain = true
        }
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
          uncertainCategories.add(category.type)
          if (target && matchesTarget(provider.provider) && category.type === target.category) targetUncertain = true
          continue
        }
        const tariff = tariffs.value.find((row) => row.status === 'active' && row.modality === need.modality && row.vehicleType === category.type)
        if (!tariff) continue
        const price = estimateTariff(tariff, route.meters)
        if (price.kind !== 'estimated') {
          unavailableEstimates += 1
          unavailableCategories.add(category.type)
          if (target && matchesTarget(provider.provider) && category.type === target.category) targetEstimateUnavailable = true
          continue
        }
        candidates.push({
          provider: provider.provider, name: provider.name, type: provider.provider.kind,
          modality: need.modality, category: category.type, territory: 'bothEndpoints', availability: 'notVerified',
          rating: reviews.kind === 'known' ? reviews.value.get(providerKey(provider.provider)) : undefined,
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
    const result = {
      kind: 'searched', candidates, incomplete, unavailableEstimates, need, route, evaluatedAt: date,
      unknownRegistration, uncertainCategories, unavailableCategories,
    } as const
    return { kind: 'evaluated', result, targetUncertain, targetEstimateUnavailable } as const
  } catch {
    return { kind: 'unavailable' } as const
  }
}

export function searchProviders(expectedUserId: string, draft: NeedDraft, date = new Date()) {
  const evaluation = evaluateSearch(expectedUserId, draft, date)
  return evaluation.kind === 'evaluated' ? evaluation.result : evaluation
}

export type SearchResult = Extract<ReturnType<typeof searchProviders>, { kind: 'searched' }>

export function revalidateProvider(expectedUserId: string, draft: NeedDraft, target: SelectionReference, date = new Date()) {
  const evaluation = evaluateSearch(expectedUserId, draft, date, target)
  if (evaluation.kind !== 'evaluated') return evaluation
  const { result, targetUncertain, targetEstimateUnavailable } = evaluation
  const candidate = result.candidates.find((option) => selectionKey(option) === selectionKey(target))
  if (candidate) return { kind: 'current', candidate, result } as const
  if (targetUncertain) return { kind: 'inconclusive', result } as const
  if (targetEstimateUnavailable) return { kind: 'estimateUnavailable', result } as const
  return { kind: 'ineligible', result } as const
}
