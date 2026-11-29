import { civilDate, isCnhCurrent } from '../domain/driverProfessional'
import { currentTerms } from '../domain/freightAftercare'
import type { Terms } from '../domain/freightAftercare'
import { evaluateSpecificFreight, fitsFreightNeed } from '../domain/freightNeed'
import type { AssignmentSnapshot, ContractedFreight, FreightRequest, ResourcePair } from '../domain/freightRequest'
import { providerKey } from '../domain/providerReference'
import { known } from '../domain/providerReadiness'
import { hasActiveFreightConflict, hasFreightConflict } from '../repositories/freightRequestRepository'
import { readAccountNames } from '../repositories/userRepository'
import { collectReadiness, readProviderFacts } from './providerFacts'
import type { ReadinessScope } from './providerFacts'

export function resources(scope: ReadinessScope & { label: string }, row: FreightRequest, facts = readProviderFacts(false)) {
  const key = providerKey(scope.provider)
  if (facts.professionals.kind !== 'known' || facts.vehicles.kind !== 'known') return null
  const { byAccount, registrations } = facts.professionals.value
  const names = readAccountNames()
  const vehicles = (facts.vehicles.value.get(key) ?? [])
    .filter((vehicle) => vehicle.type === row.category && fitsFreightNeed(row.need, vehicle))
  const drivers: { professionalId: string; linkId: string | null; name: string }[] = []
  if (scope.provider.kind === 'autonomous') {
    const current = byAccount.get(scope.userId)
    const registration = registrations.get(scope.provider.providerId)
    if (current && registration?.professionalId === current.id && row.freight?.autonomousResponsibleId === scope.userId) {
      drivers.push({ professionalId: current.id, linkId: null, name: scope.label })
    }
  } else {
    if (facts.activeLinks.kind !== 'known') return null
    for (const link of facts.activeLinks.value.get(key) ?? []) {
      const profile = byAccount.get(link.acceptedBy)
      const name = names.get(link.acceptedBy)
      if (profile?.id === link.professionalId && name) drivers.push({ professionalId: profile.id, linkId: link.id, name })
    }
  }
  return { facts, drivers, vehicles }
}

export function evaluateAssignment(current: {
  scope: ReadinessScope & { label: string }; row: FreightRequest; freight: ContractedFreight; rows: FreightRequest[]
}, pair: ResourcePair, date: Date, sources = readProviderFacts(false), phase: 'planned' | 'current' | 'continuation' = 'planned', terms: Terms = currentTerms(current.row)) {
  const { scope, row, freight, rows } = current
  if (phase === 'planned' && !isCnhCurrent(terms.date, date)) return { kind: 'ineligible', reason: 'date' } as const
  const options = resources(scope, row, sources)
  if (!options) return { kind: 'inconclusive' } as const
  const driver = options.drivers.find((item) => item.professionalId === pair.professionalId && item.linkId === pair.linkId)
  const vehicle = options.vehicles.find((item) => item.id === pair.vehicleId)
  if (!driver || !vehicle) return { kind: 'ineligible', reason: !driver ? 'driver' : 'vehicle' } as const
  const { facts, regions } = collectReadiness(scope, options.facts, pair.linkId ?? undefined)
  const category = evaluateSpecificFreight({ ...row.need, date: phase === 'planned' ? terms.date : civilDate(date) }, {
    originMunicipality: row.origin.municipalityCode, destinationMunicipality: row.destination.municipalityCode,
  }, facts, regions, known([vehicle]), date, false).find((item) => item.type === row.category)
  if (category?.state === 'inconclusive') return { kind: 'inconclusive', category } as const
  if (category?.state !== 'satisfied') return { kind: 'ineligible', reason: category ? 'conditions' : 'coverage', category } as const
  if (hasFreightConflict(rows, freight.id, terms.date, pair)) return { kind: 'conflict' } as const
  if (phase === 'continuation' && hasActiveFreightConflict(rows, freight.id, pair)) return { kind: 'occupied' } as const
  const verification = pair.linkId && options.facts.decisions.kind === 'known' ? options.facts.decisions.value.get(pair.linkId) : null
  const capacity = row.modality === 'PESSOA' && vehicle.passengers ? { passengers: vehicle.passengers.count }
    : row.modality === 'ENCOMENDA' && vehicle.cargo ? { grams: vehicle.cargo.grams, liters: vehicle.cargo.liters } : null
  if (!capacity || (pair.linkId && !verification)) return { kind: 'inconclusive' } as const
  const snapshot: AssignmentSnapshot = { driverName: driver.name, plate: vehicle.plate, vehicleName: vehicle.brand + ' ' + vehicle.model,
    color: vehicle.color, modality: row.modality, category: row.category, capacity, verificationId: verification?.id ?? null }
  return { kind: 'eligible', snapshot } as const
}
