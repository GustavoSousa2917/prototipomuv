import { revalidateCommercialRequest } from './commercialRequestEligibility'
import { isRequestIdentity, responseReasonLimit } from '../domain/freightRequest'
import type { CommercialResponse, FreightRequest, ResponseKind } from '../domain/freightRequest'
import { providerKey } from '../domain/providerReference'
import type { ProviderReference } from '../domain/providerReference'
import { parseTariffCents } from '../domain/tariff'
import { DivergentFreightRequests, freightRequestRepository, InvalidFreightRequests, requestIdentities } from '../repositories/freightRequestRepository'
import { withAuthMutation } from './authMutation'
import { resolveRequestScope } from './freightRequestQueries'

export type ResponseOperation = {
  id: string; requestId: string; expectedRevision: number; kind: ResponseKind; amount: string; reason: string
}

type ProviderAudience = ProviderReference['kind']

export function normalizeResponse(operation: ResponseOperation, initialCents: number) {
  if (!isRequestIdentity(operation.id) || !isRequestIdentity(operation.requestId)
    || !Number.isSafeInteger(operation.expectedRevision) || operation.expectedRevision < 1
    || typeof operation.reason !== 'string' || typeof operation.amount !== 'string') return null
  const reason = operation.reason.trim()
  if (reason.length > responseReasonLimit) return null
  if (operation.kind === 'agreed') return !reason && !operation.amount ? { cents: initialCents, reason } : null
  if (operation.kind === 'declined') return !operation.amount ? { cents: null, reason } : null
  if (operation.kind !== 'countered' || !reason) return null
  const cents = parseTariffCents(operation.amount)
  return cents !== null && cents !== initialCents ? { cents, reason } : null
}

function readAuthorized(audience: ProviderAudience, operation: ResponseOperation) {
  const scope = resolveRequestScope(audience)
  if (scope?.kind !== 'provider') return { kind: 'denied' } as const
  const rows = freightRequestRepository.read()
  const row = rows.find(({ id }) => id === operation.requestId)
  if (!row || providerKey(row.recipient) !== providerKey(scope.provider)) return { kind: 'denied' } as const
  return { kind: 'ready', scope, rows, row } as const
}

function existingResult(row: FreightRequest, rows: FreightRequest[], operation: ResponseOperation, actorId: string,
  content: NonNullable<ReturnType<typeof normalizeResponse>>) {
  const response = row.response
  if (response?.operationId === operation.id && response.actorId === actorId
    && operation.expectedRevision === response.event.sequence - 1 && response.kind === operation.kind
    && response.cents === content.cents && response.reason === content.reason) return { kind: 'existing' } as const
  if (rows.some((item) => item.needId === operation.id || requestIdentities(item).includes(operation.id))) return { kind: 'operationConflict' } as const
  return { kind: 'missing' } as const
}

function failure(error: unknown) {
  if (error instanceof DivergentFreightRequests) return { kind: 'divergent' } as const
  return error instanceof InvalidFreightRequests ? { kind: 'inconsistent' } as const : { kind: 'unavailable' } as const
}

type Authorized = Extract<ReturnType<typeof readAuthorized>, { kind: 'ready' }>

function sameActor(left: Authorized['scope'], right: Authorized['scope']) {
  return left.userId === right.userId && left.contextKey === right.contextKey
    && providerKey(left.provider) === providerKey(right.provider)
}

export function recoverFreightResponse(audience: ProviderAudience, operation: ResponseOperation) {
  try {
    const current = readAuthorized(audience, operation)
    if (current.kind !== 'ready') return current
    const content = normalizeResponse(operation, current.row.estimate.cents)
    return content ? existingResult(current.row, current.rows, operation, current.scope.userId, content) : { kind: 'invalid' } as const
  } catch (error) {
    return failure(error)
  }
}

export async function respondToFreightRequest(audience: ProviderAudience, input: ResponseOperation) {
  try {
    const operation = structuredClone(input)
    const actor = resolveRequestScope(audience)
    if (actor?.kind !== 'provider') return { kind: 'denied' } as const
    return await withAuthMutation(async () => {
      const current = readAuthorized(audience, operation)
      if (current.kind !== 'ready' || !sameActor(actor, current.scope)) return { kind: 'denied' } as const
      const { row, rows, scope } = current
      const content = normalizeResponse(operation, row.estimate.cents)
      if (!content) return { kind: 'invalid' } as const
      const existing = existingResult(row, rows, operation, scope.userId, content)
      if (existing.kind !== 'missing') return existing
      if (operation.expectedRevision !== row.revision) return { kind: 'stale' } as const
      if (row.status !== 'awaitingProviderResponse') return { kind: 'impeded' } as const
      const now = new Date()
      if (operation.kind !== 'declined') {
        const eligibility = revalidateCommercialRequest(row, scope, now)
        if (eligibility !== 'eligible') return { kind: eligibility } as const
      }
      const at = now.toISOString()
      const response: CommercialResponse = {
        ...content, id: crypto.randomUUID(), requestId: row.id, kind: operation.kind, recipient: row.recipient,
        actorId: scope.userId, at, currency: content.cents === null ? null : 'BRL',
        estimateReference: row.operationId, operationId: operation.id,
        event: { id: crypto.randomUUID(), kind: operation.kind, actorId: scope.userId, at, sequence: 2 },
      }
      let writeFailed = false
      try {
        freightRequestRepository.publish(rows, { ...row, revision: row.revision + 1, response,
          status: operation.kind === 'declined' ? 'declinedByProvider' : 'awaitingClientDecision' })
      } catch {
        writeFailed = true
      }
      const confirmed = recoverFreightResponse(audience, operation)
      if (confirmed.kind === 'existing') return { kind: 'published' } as const
      if (writeFailed && confirmed.kind === 'missing') return { kind: 'writeFailed' } as const
      return { kind: 'indeterminate' } as const
    })
  } catch (error) {
    return failure(error)
  }
}
