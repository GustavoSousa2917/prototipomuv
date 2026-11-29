import { currentTerms } from '../domain/freightAftercare'
import { evaluateAssignment, resources } from './assignmentEvaluation'
import { assignmentChanges, canAssignFreight, isRequestIdentity } from '../domain/freightRequest'
import type { FreightAssignment, ResourcePair } from '../domain/freightRequest'
import { providerKey } from '../domain/providerReference'
import type { ProviderReference } from '../domain/providerReference'
import { DivergentFreightRequests, InvalidFreightRequests, freightRequestRepository, requestIdentities } from '../repositories/freightRequestRepository'
import { withAuthMutation } from './authMutation'
import { resolveRequestScope } from './freightRequestQueries'

type Audience = ProviderReference['kind']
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
export function assessFreightAssignment(audience: Audience, freightId: string, pair: ResourcePair) {
  try {
    const current = readAuthorized(audience, freightId)
    return current.kind === 'ready' ? evaluateAssignment(current, pair, new Date(), undefined, current.freight.status === 'INTERROMPIDO' ? 'continuation' : 'planned') : current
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
      if (!canAssignFreight(current.freight.status)) return { kind: 'impeded' } as const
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
      const lastAt = [previous?.event.at ?? current.freight.event.at, history?.events?.at(-1)?.at ?? ''].sort().at(-1)!
      if (now.toISOString() < lastAt) return { kind: 'clock' } as const
      const evaluation = evaluateAssignment(current, input, now, undefined, current.freight.status === 'INTERROMPIDO' ? 'continuation' : 'planned')
      if (evaluation.kind !== 'eligible') return { kind: evaluation.kind } as const
      const assignment: FreightAssignment = {
        id: crypto.randomUUID(), operationId: input.id, freightId: input.freightId,
        professionalId: input.professionalId, vehicleId: input.vehicleId, linkId: input.linkId, previousId: input.previousId,
        recipient: current.scope.provider, available: true, reason: input.reason, date: currentTerms(current.row).date,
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
