import { currentTerms, pendingAgreement } from '../domain/freightAftercare'
import { civilDate, isCalendarDate } from '../domain/driverProfessional'
import { allowsFreightAction, freightActionDestination, freightActions, isDeliveryTime, isFreightAction, isOccurrenceCategory, isRequestIdentity, isTerminalFreight, openFreightInterruption, requestContent } from '../domain/freightRequest'
import type { FreightAction, FreightExecutionEvent, FreightRequest, OccurrenceCategory } from '../domain/freightRequest'
import { providerKey } from '../domain/providerReference'
import { activeContextRepository } from '../repositories/activeContextRepository'
import { freightRequestRepository, hasActiveFreightConflict, InvalidFreightRequests, requestIdentities } from '../repositories/freightRequestRepository'
import { organizationRepository } from '../repositories/organizationRepository'
import { sessionRepository } from '../repositories/sessionRepository'
import { evaluateAssignment } from './assignmentEvaluation'
import type { ReadinessScope } from './providerFacts'
import { withAuthMutation } from './authMutation'
import { resolveRequestScope } from './freightRequestQueries'
import type { RequestAudience } from './freightRequestQueries'
import { linkedFreightActor } from './operationalFreightQueries'

export type ExecutionAudience = RequestAudience | 'linkedDriver'
export type ExecutionOperation = {
  id: string; freightId: string; action: FreightAction; revision: number; assignmentId: string | null
  confirmed: boolean; contingency: boolean; declaration: boolean; reason: string; notes: string
  occurrenceCategory?: OccurrenceCategory
  delivery: { recipient: string; date: string; time: string } | null
}

function identity() {
  const session = sessionRepository.read()
  const selection = activeContextRepository.read()
  return session && selection?.userId === session.userId ? { userId: session.userId, context: selection.contextKey } : null
}

const pendingExecutions = new Map<string, ExecutionOperation>()

function pendingKey(audience: ExecutionAudience, freightId: string, actor: NonNullable<ReturnType<typeof identity>>) {
  return JSON.stringify([audience, freightId, actor.userId, actor.context])
}

export function pendingFreightExecution(audience: ExecutionAudience, freightId: string) {
  try {
    const actor = identity()
    return actor ? pendingExecutions.get(pendingKey(audience, freightId, actor)) : undefined
  } catch {
    return undefined
  }
}

function authorize(audience: ExecutionAudience, row: FreightRequest, actor: NonNullable<ReturnType<typeof identity>>) {
  const freight = row.freight!
  const assignment = freight.operational?.assignments.at(-1)
  if (audience === 'linkedDriver') {
    const scope = linkedFreightActor()
    if (scope.kind !== 'ready' || scope.userId !== actor.userId || scope.context !== actor.context || !assignment
      || scope.link.id !== assignment.linkId || scope.link.professionalId !== assignment.professionalId
      || providerKey(scope.link.organization) !== providerKey(row.recipient)) return null
    return { role: 'executor' as const }
  }
  const scope = resolveRequestScope(audience)
  if (scope?.kind === 'client') return scope.id === row.clientId && scope.id === actor.userId ? { role: 'client' as const } : null
  if (!scope || scope.userId !== actor.userId || scope.contextKey !== actor.context
    || providerKey(scope.provider) !== providerKey(row.recipient)) return null
  if (scope.provider.kind === 'autonomous') {
    return freight.autonomousResponsibleId === actor.userId ? { role: 'autonomous' as const, scope } : null
  }
  return { role: 'manager' as const }
}

type Role = NonNullable<ReturnType<typeof authorize>>['role']
function canAct(role: Role, action: FreightAction) {
  if (action === 'cancel') return role !== 'executor'
  if (role === 'client') return false
  return role !== 'manager' || action === 'interrupt' || action === 'close' || action === 'occurrence'
}

function read(audience: ExecutionAudience, id: string, actor = identity()) {
  if (!actor) return { kind: 'denied' } as const
  const rows = freightRequestRepository.read()
  const row = rows.find(({ freight }) => freight?.id === id)
  if (!row?.freight) return { kind: 'denied' } as const
  const access = authorize(audience, row, actor)
  if (!access) return { kind: 'denied' } as const
  return { kind: 'ready', rows, row, freight: row.freight, actor, access } as const
}

type Current = Extract<ReturnType<typeof read>, { kind: 'ready' }>

function executionAssessment(current: Current, now: Date, continuation = false) {
  const { freight, row, rows, access } = current
  const pair = freight.operational?.assignments.at(-1)
  if (pendingAgreement(row)) return 'agreement'
  if (!pair?.available) return 'ineligible'
  if (!continuation && currentTerms(row).date !== civilDate(now)) return 'date'
  let scope: ReadinessScope & { label: string }
  if (access.role === 'autonomous') scope = access.scope
  else if (row.recipient.kind !== 'autonomous') {
    const organization = organizationRepository.findById(row.recipient.organizationId)
    if (!organization || organization.kind !== row.recipient.kind) return 'inconclusive'
    scope = { provider: row.recipient, userId: current.actor.userId,
      intendedModalities: organization.intendedModalities, label: organization.tradeName }
  } else return 'ineligible'
  const result = evaluateAssignment({ row, freight, rows, scope }, pair, now, undefined, continuation ? 'continuation' : 'planned')
  if (result.kind !== 'eligible') return result.kind
  return hasActiveFreightConflict(rows, freight.id, pair) ? 'occupied' : 'eligible'
}

function failure(error: unknown) {
  return { kind: error instanceof InvalidFreightRequests ? 'inconsistent' : 'unavailable' } as const
}

export function executionOptions(audience: ExecutionAudience, id: string) {
  try {
    const current = read(audience, id)
    if (current.kind !== 'ready') return current
    if (audience === 'linkedDriver' && isTerminalFreight(current.freight.status)) return { kind: 'denied' } as const
    const actions = (Object.keys(freightActions) as FreightAction[]).filter((action) =>
      canAct(current.access.role, action) && allowsFreightAction(current.freight.status, action))
    const pair = current.freight.operational?.assignments.at(-1)
    return { kind: 'ready', actions, contingency: current.access.role === 'manager',
      revision: current.freight.operational?.revision ?? 0, assignmentId: pair?.id ?? null,
      pair: pair && { driver: pair.snapshot.driverName, vehicle: pair.snapshot.vehicleName, plate: pair.snapshot.plate },
      assessment: actions.includes('start') || actions.includes('resume')
        ? executionAssessment(current, new Date(), actions.includes('resume')) : null } as const
  } catch (error) {
    return failure(error)
  }
}

function normalize(input: ExecutionOperation) {
  if (!isRequestIdentity(input.id) || !isRequestIdentity(input.freightId) || !isFreightAction(input.action)
    || !Number.isSafeInteger(input.revision) || input.revision < 0
    || (input.assignmentId !== null && !isRequestIdentity(input.assignmentId))
    || input.confirmed !== true || typeof input.contingency !== 'boolean' || typeof input.declaration !== 'boolean'
    || typeof input.reason !== 'string' || typeof input.notes !== 'string') return null
  const reason = input.reason.trim(), notes = input.notes.trim()
  const hasReason = input.action === 'cancel' || input.action === 'interrupt' || input.action === 'close'
    || input.action === 'resume' || input.action === 'occurrence'
  if (input.action === 'occurrence' ? !isOccurrenceCategory(input.occurrenceCategory) : input.occurrenceCategory !== undefined) return null
  if (reason.length > 500 || notes.length > 500 || Boolean(reason) !== hasReason
    || (notes && input.action !== 'finish' && input.action !== 'close')
    || input.declaration !== (input.action === 'finish' || input.action === 'close')) return null
  let delivery: ExecutionOperation['delivery'] = null
  if (input.delivery !== null) {
    if (input.action !== 'finish' || !input.delivery || typeof input.delivery.recipient !== 'string'
      || !isCalendarDate(input.delivery.date) || !isDeliveryTime(input.delivery.time)) return null
    const recipient = input.delivery.recipient.trim()
    if (!recipient || recipient.length > 500) return null
    delivery = { recipient, date: input.delivery.date, time: input.delivery.time }
  }
  return { ...input, reason, notes, delivery }
}

function replay(current: Current, input: ExecutionOperation) {
  const event = current.freight.operational?.events?.find(({ operationId }) => operationId === input.id)
  if (event) {
    const delivery = event.delivery && { recipient: event.delivery.recipient, date: event.delivery.date, time: event.delivery.time }
    if (event.actorId === current.actor.userId && event.context === current.actor.context && event.action === input.action
      && event.revision === input.revision + 1 && event.assignmentId === input.assignmentId
      && event.reason === input.reason && event.notes === input.notes && event.contingency === input.contingency
      && event.occurrenceCategory === input.occurrenceCategory && event.declaration === input.declaration && requestContent(delivery) === requestContent(input.delivery)) {
      return { kind: 'existing', status: event.to, at: event.at } as const
    }
    return { kind: 'operationConflict' } as const
  }
  return current.rows.some((row) => row.needId === input.id || requestIdentities(row).includes(input.id))
    ? { kind: 'operationConflict' } as const : { kind: 'missing' } as const
}

export function recoverFreightExecution(audience: ExecutionAudience, operation: ExecutionOperation) {
  try {
    const input = normalize(operation)
    if (!input) return { kind: 'invalid' } as const
    const current = read(audience, input.freightId)
    if (current.kind !== 'ready') return current
    const result = replay(current, input)
    const key = pendingKey(audience, input.freightId, current.actor)
    const pending = pendingExecutions.get(key)
    if (pending && requestContent(pending) === requestContent(input)
      && (result.kind === 'existing' || result.kind === 'missing' || result.kind === 'operationConflict')) pendingExecutions.delete(key)
    return result
  } catch (error) {
    return failure(error)
  }
}

export async function executeFreightAction(audience: ExecutionAudience, operation: ExecutionOperation) {
  try {
    const input = normalize(structuredClone(operation))
    if (!input) return { kind: 'invalid' } as const
    const initiator = identity()
    if (!initiator) return { kind: 'denied' } as const
    return await withAuthMutation(async () => {
      const actor = identity()
      if (!actor || actor.userId !== initiator.userId || actor.context !== initiator.context) return { kind: 'denied' } as const
      const current = read(audience, input.freightId, actor)
      if (current.kind !== 'ready') return current
      const { access, freight, row, rows } = current
      if (!canAct(access.role, input.action) || input.contingency !== (access.role === 'manager' && (input.action === 'interrupt' || input.action === 'close'))) {
        return { kind: 'denied' } as const
      }
      const key = pendingKey(audience, input.freightId, actor)
      const pending = pendingExecutions.get(key)
      if (pending && requestContent(pending) !== requestContent(input)) {
        return { kind: pending.id === input.id ? 'operationConflict' : 'indeterminate' } as const
      }
      const previous = replay(current, input)
      if (previous.kind !== 'missing') {
        pendingExecutions.delete(key)
        return previous
      }
      if (pending) pendingExecutions.delete(key)
      const history = freight.operational, pair = history?.assignments.at(-1)
      if (input.revision !== (history?.revision ?? 0) || input.assignmentId !== (pair?.id ?? null)) return { kind: 'stale' } as const
      if (!allowsFreightAction(freight.status, input.action)) return { kind: 'state' } as const
      const now = new Date(), at = now.toISOString()
      const lastAt = [history?.events?.at(-1)?.at ?? '', pair?.event.at ?? freight.event.at].sort().at(-1)!
      if (at < lastAt) return { kind: 'clock' } as const
      if (input.action === 'start' || input.action === 'resume') {
        const assessment = executionAssessment(current, now, input.action === 'resume')
        if (assessment !== 'eligible') return { kind: assessment } as const
      }
      if (Boolean(input.delivery) !== (input.action === 'finish' && row.modality === 'ENCOMENDA')) return { kind: 'invalid' } as const
      let delivery: FreightExecutionEvent['delivery'] = null
      if (input.delivery) {
        const instant = new Date(input.delivery.date + 'T' + input.delivery.time)
        const started = history?.events?.find(({ action }) => action === 'start')
        const localTime = [instant.getHours(), instant.getMinutes(), instant.getSeconds()]
          .map((part) => String(part).padStart(2, '0')).join(':')
        if (!Number.isFinite(instant.getTime()) || civilDate(instant) !== input.delivery.date
          || localTime.slice(0, input.delivery.time.length) !== input.delivery.time
          || !started || instant < new Date(started.at) || instant > now) return { kind: 'deliveryTime' } as const
        delivery = { ...input.delivery, at: instant.toISOString(), offsetMinutes: instant.getTimezoneOffset() }
      }
      const needsInterruption = input.action === 'close' || input.action === 'resume'
      const interruptionId = needsInterruption ? openFreightInterruption(history) : null
      if (needsInterruption && !interruptionId) return { kind: 'state' } as const
      const event: FreightExecutionEvent = {
        id: crypto.randomUUID(), operationId: input.id, freightId: freight.id, action: input.action,
        from: freight.status, to: freightActionDestination(freight.status, input.action), revision: input.revision + 1, sequence: input.revision + 5,
        actorId: actor.userId, context: actor.context, at, assignmentId: input.assignmentId, interruptionId,
        reason: input.reason, notes: input.notes, contingency: input.contingency, declaration: input.declaration, delivery,
        ...(input.occurrenceCategory ? { occurrenceCategory: input.occurrenceCategory } : {}),
        civilDate: input.action === 'start' ? civilDate(now) : null, contractedDate: input.action === 'start' ? currentTerms(row).date : null,
      }
      let writeFailed = false
      try {
        freightRequestRepository.publishExecution(rows, event)
      } catch {
        writeFailed = true
      }
      const result = recoverFreightExecution(audience, input)
      if (result.kind === 'existing') return { ...result, kind: 'published' } as const
      if (writeFailed && result.kind === 'missing') return { kind: 'writeFailed' } as const
      pendingExecutions.set(key, input)
      return { kind: 'indeterminate' } as const
    })
  } catch (error) {
    return failure(error)
  }
}
