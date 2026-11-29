import { isRequestIdentity, responseReasonLimit } from '../domain/freightRequest'
import type { ClientDecisionKind, FreightRequest } from '../domain/freightRequest'
import { DivergentFreightRequests, freightRequestRepository, InvalidFreightRequests, requestIdentities } from '../repositories/freightRequestRepository'
import { withAuthMutation } from './authMutation'
import { currentRecipientScope, revalidateCommercialRequest } from './commercialRequestEligibility'
import { resolveRequestScope } from './freightRequestQueries'

export type DecisionOperation = {
  id: string; requestId: string; expectedRevision: number; kind: ClientDecisionKind
  responseId: string | null; cents: number | null; reason: string
}

function readDecision(clientId: string, input: DecisionOperation) {
  const scope = resolveRequestScope('client')
  if (scope?.kind !== 'client' || scope.id !== clientId) return { kind: 'denied' } as const
  const { id, requestId, expectedRevision, kind, responseId, cents } = input
  if (!isRequestIdentity(id) || !isRequestIdentity(requestId) || !Number.isSafeInteger(expectedRevision)
    || expectedRevision < 1 || !['confirmed', 'declined', 'closed'].includes(kind)
    || typeof input.reason !== 'string' || (responseId !== null && !isRequestIdentity(responseId))) return { kind: 'invalid' } as const
  const reason = input.reason.trim()
  if (reason.length > responseReasonLimit || (kind === 'confirmed'
    ? reason !== '' || !Number.isSafeInteger(cents) || cents === null || cents <= 0
    : cents !== null)) return { kind: 'invalid' } as const
  const rows = freightRequestRepository.read()
  const row = rows.find((item) => item.id === requestId && item.clientId === clientId)
  if (!row) return { kind: 'denied' } as const
  const decision = row.decision
  if (decision?.operationId === id && decision.kind === kind && decision.responseId === responseId
    && decision.cents === cents && decision.reason === reason && expectedRevision + 1 === decision.event.sequence) {
    return { kind: 'existing', freightId: row.freight?.id } as const
  }
  if (rows.some((item) => item.needId === id || requestIdentities(item).includes(id))) return { kind: 'operationConflict' } as const
  return { kind: 'ready', rows, row, reason } as const
}

function failure(error: unknown) {
  if (error instanceof DivergentFreightRequests) return { kind: 'divergent' } as const
  return error instanceof InvalidFreightRequests ? { kind: 'inconsistent' } as const : { kind: 'unavailable' } as const
}

export function recoverFreightDecision(clientId: string, operation: DecisionOperation) {
  try {
    const current = readDecision(clientId, operation)
    return current.kind === 'ready' ? { kind: 'missing' } as const : current
  } catch (error) {
    return failure(error)
  }
}

export async function decideFreightRequest(clientId: string, input: DecisionOperation) {
  try {
    const operation = structuredClone(input)
    const initiator = resolveRequestScope('client')
    if (initiator?.kind !== 'client' || initiator.id !== clientId) return { kind: 'denied' } as const
    return await withAuthMutation(async () => {
      const current = readDecision(initiator.id, operation)
      if (current.kind !== 'ready') return current
      const { row, rows, reason } = current
      if (row.revision !== operation.expectedRevision || (row.response?.id ?? null) !== operation.responseId) {
        return { kind: 'stale' } as const
      }
      const deciding = row.status === 'awaitingClientDecision'
      if (!deciding && (operation.kind !== 'closed' || row.status !== 'awaitingProviderResponse')) {
        return { kind: 'impeded' } as const
      }
      const now = new Date()
      const cents = operation.kind === 'confirmed' ? row.response?.cents : null
      let autonomousResponsibleId: string | null = null
      if (operation.kind === 'confirmed') {
        if (cents !== operation.cents) return { kind: 'stale' } as const
        const scope = currentRecipientScope(row)
        if (!scope) return { kind: 'ineligible' } as const
        if (row.recipient.kind === 'autonomous') autonomousResponsibleId = scope.userId
        const outcome = revalidateCommercialRequest(row, scope, now)
        if (outcome !== 'eligible') return { kind: outcome } as const
      }
      const revision = row.revision + 1
      const at = now.toISOString()
      const next: FreightRequest = {
        ...row, revision, status: operation.kind === 'confirmed' ? 'contracted'
          : operation.kind === 'declined' ? 'declinedByClient' : 'closedByClient',
        decision: { kind: operation.kind, operationId: operation.id, responseId: row.response?.id ?? null,
          cents: cents ?? null, reason, event: { id: crypto.randomUUID(), actorId: clientId, at, sequence: revision } },
      }
      if (operation.kind === 'confirmed' && row.response && cents != null) {
        next.freight = {
          id: crypto.randomUUID(), requestId: row.id, needId: row.needId, responseId: row.response.id,
          clientId, recipient: row.recipient, modality: row.modality, category: row.category, cents,
          currency: 'BRL', status: 'AGUARDANDO_DESIGNACAO', autonomousResponsibleId,
          event: { id: crypto.randomUUID(), actorId: clientId, at, sequence: 4 },
        }
      }
      let writeFailed = false
      try {
        freightRequestRepository.publish(rows, next)
      } catch {
        writeFailed = true
      }
      const confirmed = recoverFreightDecision(clientId, operation)
      if (confirmed.kind === 'existing') return { kind: 'published', freightId: confirmed.freightId } as const
      if (writeFailed && confirmed.kind === 'missing') return { kind: 'writeFailed' } as const
      return { kind: 'indeterminate' } as const
    })
  } catch (error) {
    return failure(error)
  }
}
