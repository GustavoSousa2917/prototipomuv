import { isCnhCurrent } from '../domain/driverProfessional'
import { evaluateSpecificFreight, fitsFreightNeed } from '../domain/freightNeed'
import { assignmentChanges, isRequestIdentity } from '../domain/freightRequest'
import type { AssignmentSnapshot, FreightAssignment, FreightRequest, ResourcePair } from '../domain/freightRequest'
import { providerKey } from '../domain/providerReference'
import type { ProviderReference } from '../domain/providerReference'
import { known } from '../domain/providerReadiness'
import { DivergentFreightRequests, InvalidFreightRequests, freightRequestRepository, hasFreightConflict, requestIdentities } from '../repositories/freightRequestRepository'
import { readAccountNames } from '../repositories/userRepository'
import { withAuthMutation } from './authMutation'
import { resolveRequestScope } from './freightRequestQueries'
import { collectReadiness, readProviderFacts } from './providerFacts'

type Audience = ProviderReference['kind']
type ProviderScope = Extract<ReturnType<typeof resolveRequestScope>, { kind: 'provider' }>
export type AssignmentOperation = ResourcePair & {
  id: string; freightId: string; revision: number; previousId: string | null; available: boolean; reason: string
}

function failure(error: unknown) {
  if (error instanceof DivergentFreightRequests) return { kind: 'divergent' } as const
  return error instanceof InvalidFreightRequests ? { kind: 'inconsistent' } as const : { kind: 'unavailable' } as const
}

function readAuthorized(audience: Audience, freightId: string) {
  const scope = resolveRequestScope(audience)
  if (scope?.kind !== 'provider') return { kind: 'denied' } as const
  const rows = freightRequestRepository.read()
  const row = rows.find((item) => item.freight?.id === freightId)
  if (!row?.freight || providerKey(row.recipient) !== providerKey(scope.provider)) return { kind: 'denied' } as const
  return { kind: 'ready', scope, rows, row, freight: row.freight } as const
}

function resources(scope: ProviderScope, row: FreightRequest) {
  const facts = readProviderFacts(false)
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

export function listAssignmentOptions(audience: Audience, freightId: string) {
  try {
    const current = readAuthorized(audience, freightId)
    if (current.kind !== 'ready') return current
    const options = resources(current.scope, current.row)
    if (!options) return { kind: 'inconclusive' } as const
    return { kind: 'ready', drivers: options.drivers,
      vehicles: options.vehicles.map(({ id, brand, model, plate }) => ({ id, label: brand + ' ' + model + ' · ' + plate })) } as const
  } catch (error) {
    return failure(error)
  }
}

type Current = Extract<ReturnType<typeof readAuthorized>, { kind: 'ready' }>
function evaluate(current: Current, pair: ResourcePair, date: Date) {
  const { scope, row, freight, rows } = current
  if (!isCnhCurrent(row.need.date, date)) return { kind: 'ineligible' } as const
  const options = resources(scope, row)
  if (!options) return { kind: 'inconclusive' } as const
  const driver = options.drivers.find((item) => item.professionalId === pair.professionalId && item.linkId === pair.linkId)
  const vehicle = options.vehicles.find((item) => item.id === pair.vehicleId)
  if (!driver || !vehicle) return { kind: 'ineligible' } as const
  const { facts, regions } = collectReadiness(scope, options.facts, pair.linkId ?? undefined)
  const category = evaluateSpecificFreight(row.need, {
    originMunicipality: row.origin.municipalityCode, destinationMunicipality: row.destination.municipalityCode,
  }, facts, regions, known([vehicle]), date, false).find((item) => item.type === row.category)
  if (category?.state === 'inconclusive') return { kind: 'inconclusive' } as const
  if (category?.state !== 'satisfied') return { kind: 'ineligible' } as const
  if (hasFreightConflict(rows, freight.id, row.need.date, pair)) return { kind: 'conflict' } as const
  const verification = pair.linkId && options.facts.decisions.kind === 'known' ? options.facts.decisions.value.get(pair.linkId) : null
  const capacity = row.modality === 'PESSOA' && vehicle.passengers ? { passengers: vehicle.passengers.count }
    : row.modality === 'ENCOMENDA' && vehicle.cargo ? { grams: vehicle.cargo.grams, liters: vehicle.cargo.liters } : null
  if (!capacity || (pair.linkId && !verification)) return { kind: 'inconclusive' } as const
  const snapshot: AssignmentSnapshot = { driverName: driver.name, plate: vehicle.plate, vehicleName: vehicle.brand + ' ' + vehicle.model,
    color: vehicle.color, modality: row.modality, category: row.category, capacity, verificationId: verification?.id ?? null }
  return { kind: 'eligible', snapshot } as const
}

export function assessFreightAssignment(audience: Audience, freightId: string, pair: ResourcePair) {
  try {
    const current = readAuthorized(audience, freightId)
    return current.kind === 'ready' ? evaluate(current, pair, new Date()) : current
  } catch (error) {
    return failure(error)
  }
}

function normalized(input: AssignmentOperation) {
  if (!isRequestIdentity(input.id) || !isRequestIdentity(input.freightId) || !Number.isSafeInteger(input.revision)
    || input.revision < 0 || (input.previousId !== null && !isRequestIdentity(input.previousId))
    || typeof input.professionalId !== 'string' || !input.professionalId.trim()
    || typeof input.vehicleId !== 'string' || !input.vehicleId.trim()
    || (input.linkId !== null && (typeof input.linkId !== 'string' || !input.linkId.trim()))
    || typeof input.reason !== 'string') return null
  return { ...input, reason: input.reason.trim() }
}

function replay(current: Current, input: AssignmentOperation) {
  const same = current.freight.operational?.assignments.find((row) => row.operationId === input.id)
  if (same && same.event.actorId === current.scope.userId && same.event.sequence === input.revision + 5
    && same.previousId === input.previousId && same.reason === input.reason && same.available === input.available
    && same.linkId === input.linkId && !assignmentChanges(same, input)) {
    return { kind: 'existing', assignmentId: same.id } as const
  }
  if (current.rows.some((row) => row.needId === input.id || requestIdentities(row).includes(input.id))) return { kind: 'operationConflict' } as const
  return { kind: 'missing' } as const
}

export function recoverFreightAssignment(audience: Audience, operation: AssignmentOperation) {
  try {
    const input = normalized(operation)
    if (!input) return { kind: 'invalid' } as const
    const current = readAuthorized(audience, input.freightId)
    return current.kind === 'ready' ? replay(current, input) : current
  } catch (error) {
    return failure(error)
  }
}

export async function confirmFreightAssignment(audience: Audience, operation: AssignmentOperation) {
  try {
    const input = normalized(structuredClone(operation))
    if (!input) return { kind: 'invalid' } as const
    const initiator = resolveRequestScope(audience)
    if (initiator?.kind !== 'provider') return { kind: 'denied' } as const
    return await withAuthMutation(async () => {
      const current = readAuthorized(audience, input.freightId)
      if (current.kind !== 'ready' || current.scope.userId !== initiator.userId
        || current.scope.contextKey !== initiator.contextKey || providerKey(current.scope.provider) !== providerKey(initiator.provider)) {
        return { kind: 'denied' } as const
      }
      const existing = replay(current, input)
      if (existing.kind !== 'missing') return existing
      const history = current.freight.operational
      const previous = history?.assignments.at(-1)
      if ((history?.revision ?? 0) !== input.revision || (previous?.id ?? null) !== input.previousId) return { kind: 'stale' } as const
      if (input.available !== true) return { kind: 'declarationMissing' } as const
      if (previous) {
        if (!assignmentChanges(input, previous) || (audience === 'autonomous' && input.professionalId !== previous.professionalId)) {
          return { kind: 'impeded' } as const
        }
        if (!input.reason || input.reason.length > 500) return { kind: 'invalidReason' } as const
      } else if (input.reason) return { kind: 'invalidReason' } as const
      const now = new Date()
      const evaluation = evaluate(current, input, now)
      if (evaluation.kind !== 'eligible') return { kind: evaluation.kind } as const
      const assignment: FreightAssignment = {
        id: crypto.randomUUID(), operationId: input.id, freightId: input.freightId,
        professionalId: input.professionalId, vehicleId: input.vehicleId, linkId: input.linkId, previousId: input.previousId,
        recipient: current.scope.provider, available: true, reason: input.reason, date: current.row.need.date,
        snapshot: evaluation.snapshot,
        event: { id: crypto.randomUUID(), kind: previous ? 'replaced' : 'assigned', actorId: current.scope.userId,
          at: now.toISOString(), sequence: input.revision + 5 },
      }
      let writeFailed = false
      try {
        freightRequestRepository.publishAssignment(current.rows, input.freightId, assignment)
      } catch {
        writeFailed = true
      }
      const confirmed = recoverFreightAssignment(audience, input)
      if (confirmed.kind === 'existing' && confirmed.assignmentId === assignment.id) {
        return { kind: 'published', assignmentId: assignment.id } as const
      }
      if (writeFailed && confirmed.kind === 'missing') return { kind: 'writeFailed' } as const
      return { kind: 'indeterminate' } as const
    })
  } catch (error) {
    return failure(error)
  }
}
