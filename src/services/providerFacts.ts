import type { FreightModality } from '../domain/autonomousProvider'
import { driverDetails } from '../domain/driverProfessional'
import { providerKey } from '../domain/providerReference'
import { known, unavailable } from '../domain/providerReadiness'
import type { Fact, ProfessionalFacts, ReadinessFacts, ReadinessProfessionalEvidence } from '../domain/providerReadiness'
import { authorizationModalities, authorizationStatus } from '../domain/providerAuthorization'
import { vehicleTypes } from '../domain/vehicle'
import type { VehicleType } from '../domain/vehicle'
import { driverProfessionalRepository } from '../repositories/driverProfessionalRepository'
import { driverLinkRepository } from '../repositories/driverLinkRepository'
import { driverVerificationRepository } from '../repositories/driverVerificationRepository'
import { providerAuthorizationRepository } from '../repositories/providerAuthorizationRepository'
import { serviceRegionRepository } from '../repositories/serviceRegionRepository'
import { tariffRepository } from '../repositories/tariffRepository'
import { vehicleRepository } from '../repositories/vehicleRepository'

import type { ProviderReference } from '../domain/providerReference'

export type ReadinessScope = {
  provider: ProviderReference
  userId: string
  intendedModalities: readonly FreightModality[]
}

export function readFact<T>(read: () => T): Fact<T> {
  try {
    return known(read())
  } catch {
    return unavailable
  }
}

export function mapFact<A, B>(fact: Fact<A>, map: (value: A) => B): Fact<B> {
  return fact.kind === 'known' ? known(map(fact.value)) : unavailable
}

function groupByProvider<T>(rows: readonly T[], reference: (row: T) => ProviderReference) {
  const groups = new Map<string, T[]>()
  for (const row of rows) {
    const key = providerKey(reference(row))
    const group = groups.get(key)
    if (group) group.push(row)
    else groups.set(key, [row])
  }
  return groups
}

function forProvider<T>(source: Fact<Map<string, T[]>>, key: string) {
  return mapFact(source, (groups) => groups.get(key) ?? [])
}

export function readProviderFacts(includeTariffs = true) {
  const store = readFact(() => driverProfessionalRepository.read().store)
  const professionals = mapFact(store, (value) => ({
    byAccount: new Map(value.professionals.map((row) => [row.userId, row])),
    ids: new Set(value.professionals.map((row) => row.id)),
    registrations: new Map(value.autonomousRegistrations.map((row) => [row.id, row])),
  }))
  const links = readFact(() => driverLinkRepository.read().links)
  const activeLinks = mapFact(links, (rows) => groupByProvider(rows.filter((row) => row.status === 'active'), (row) => row.organization))
  const decisions = links.kind === 'unavailable' ? unavailable : readFact(() => {
    const latest = new Map<string, ReturnType<typeof driverVerificationRepository.read>[number]>()
    for (const decision of driverVerificationRepository.read(links.value)) {
      if (decision.sequence > (latest.get(decision.linkId)?.sequence ?? 0)) latest.set(decision.linkId, decision)
    }
    return latest
  })
  const own = <T extends { provider: ProviderReference }>(rows: T[]) => groupByProvider(rows, (row) => row.provider)
  return {
    store, professionals, activeLinks, decisions,
    authorizations: readFact(() => own(providerAuthorizationRepository.read())),
    regions: readFact(() => own(serviceRegionRepository.read())),
    vehicles: readFact(() => own(vehicleRepository.read())),
    tariffs: includeTariffs ? readFact(() => own(tariffRepository.read())) : unavailable,
  }
}

function readProfessional(scope: ReadinessScope, sources: ReturnType<typeof readProviderFacts>, selectedLinkId?: string): ProfessionalFacts {
  const { provider } = scope
  const { professionals, decisions } = sources
  if (provider.kind === 'autonomous') {
    return { kind: 'autonomous', details: mapFact(professionals, ({ byAccount, registrations }) => {
      const registration = registrations.get(provider.providerId)
      const profile = byAccount.get(scope.userId)
      return profile && registration?.professionalId === profile.id ? driverDetails(profile) : null
    }) }
  }
  const links = forProvider(sources.activeLinks, providerKey(provider))
  if (links.kind === 'unavailable') return { kind: 'organization', candidates: unavailable }
  const active = selectedLinkId === undefined ? links.value : links.value.filter((link) => link.id === selectedLinkId)
  return { kind: 'organization', candidates: known(active.map((link) => ({
    professional: mapFact(professionals, ({ byAccount, ids }): ReadinessProfessionalEvidence => {
      const profile = byAccount.get(link.acceptedBy)
      if (!profile || profile.id !== link.professionalId) {
        const inconsistent = profile || ids.has(link.professionalId)
        return { kind: 'unavailable', reason: inconsistent ? 'inconsistent' : 'missing' }
      }
      return { kind: 'available', details: driverDetails(profile) }
    }),
    verification: mapFact(decisions, (latest) => latest.get(link.id) ?? null),
  }))) }
}

export function collectReadiness(scope: ReadinessScope, sources: ReturnType<typeof readProviderFacts>, selectedLinkId?: string) {
  const key = providerKey(scope.provider)
  const authorizations = forProvider(sources.authorizations, key)
  const regions = forProvider(sources.regions, key)
  const vehicles = forProvider(sources.vehicles, key)
  const tariffs = forProvider(sources.tariffs, key)
  const professional = readProfessional(scope, sources, selectedLinkId)
  const types = Object.keys(vehicleTypes) as VehicleType[]
  const modalities = Object.fromEntries(authorizationModalities.map((modality) => [modality, {
    intended: known(scope.intendedModalities.includes(modality)),
    authorization: mapFact(authorizations, (rows) => authorizationStatus(rows.find((row) => row.modality === modality))),
    region: mapFact(regions, (rows) => rows.some((row) => row.modality === modality)),
    categories: Object.fromEntries(types.map((type) => [type, {
      vehicle: mapFact(vehicles, (rows) => rows.some((row) => row.status === 'active' && row.type === type && row.modalities.includes(modality))),
      tariff: mapFact(tariffs, (rows) => rows.some((row) => row.status === 'active' && row.vehicleType === type && row.modality === modality)),
    }])),
  }])) as Record<FreightModality, ReadinessFacts['modalities'][FreightModality]>
  return { facts: { provider: scope.provider, registration: known(true), professional, modalities }, vehicles, regions, tariffs }
}
