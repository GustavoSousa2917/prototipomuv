import { isRequestCategory, isRequestIdentity, isRequestTerms, normalizeOperationalDetails, normalizeRequestNeed, requestContent, latestAttempt, retryableStatuses } from '../domain/freightRequest'
import type { FreightRequest, OperationalDetails } from '../domain/freightRequest'
import type { NeedDraft } from '../domain/freightNeed'
import { isProviderReference, providerKey } from '../domain/providerReference'
import type { ProviderReference } from '../domain/providerReference'
import { autonomousProviderRepository } from '../repositories/autonomousProviderRepository'
import { freightRequestRepository, requestIdentities } from '../repositories/freightRequestRepository'
import { organizationRepository } from '../repositories/organizationRepository'
import { withAuthMutation } from './authMutation'
import { authorizeCommercialClient, revalidateProvider, sameQuotedTerms } from './providerSearch'
import type { SearchCandidate, SelectionReference } from './providerSearch'
import { simulatedPoints } from './simulatedDistance'

export type SendOperation = {
  id: string; needId: string; previousAttemptId?: string; draft: NeedDraft; selection: SelectionReference; operational: OperationalDetails
  accepted: Pick<SearchCandidate['estimate'], 'meters' | 'currency' | 'cents'>
}

export function selfContracting(clientId: string, recipient: ProviderReference) {
  if (recipient.kind === 'autonomous') {
    return autonomousProviderRepository.findById(recipient.providerId)?.userId === clientId
  }
  const { organizations, responsibilities } = organizationRepository.read()
  return organizations.some((row) => row.id === recipient.organizationId && row.kind === recipient.kind)
    && responsibilities.some((row) => row.organizationId === recipient.organizationId && row.userId === clientId)
}

export function checkFreightRequestRecipient(clientId: string, recipient: ProviderReference) {
  try {
    const access = authorizeCommercialClient(clientId)
    if (access.kind !== 'authorized') return access
    if (!isProviderReference(recipient)) return { kind: 'invalid' } as const
    return selfContracting(clientId, recipient) ? { kind: 'selfContracting' } as const : { kind: 'allowed' } as const
  } catch {
    return { kind: 'unavailable' } as const
  }
}

function operationContent(operation: SendOperation) {
  if ((operation.previousAttemptId !== undefined && !isRequestIdentity(operation.previousAttemptId))
    || !isRequestIdentity(operation.id) || !isRequestIdentity(operation.needId) || operation.id === operation.needId
    || !isProviderReference(operation.selection?.provider) || !isRequestCategory(operation.selection.category)
    || !isRequestTerms(operation.accepted)) return null
  try {
    const normalized = normalizeRequestNeed(operation.draft)
    const operational = normalizeOperationalDetails(operation.operational)
    if (normalized?.kind !== 'valid' || normalized.need.modality !== operation.selection.modality || !operational) return null
    return { need: normalized.need, operational }
  } catch {
    return null
  }
}

function matchesOperation(row: FreightRequest, clientId: string, operation: SendOperation, content: NonNullable<ReturnType<typeof operationContent>>) {
  return row.clientId === clientId && row.needId === operation.needId && row.operationId === operation.id
    && row.previousAttemptId === operation.previousAttemptId
    && providerKey(row.recipient) === providerKey(operation.selection.provider) && row.category === operation.selection.category
    && row.modality === operation.selection.modality && sameQuotedTerms(row.estimate, operation.accepted)
    && requestContent(row.need) === requestContent(content.need)
    && requestContent(row.operational) === requestContent(content.operational)
}

function readRequests() {
  try {
    return freightRequestRepository.readAttempts()
  } catch {
    return null
  }
}

export function recoverFreightRequest(clientId: string, reference: { needId: string; attempt?: 'active' | 'latest' } | { operation: SendOperation }) {
  try {
    const access = authorizeCommercialClient(clientId)
    if (access.kind !== 'authorized') return access
    const attempts = readRequests()
    if (!attempts) return { kind: 'collectionUnavailable' } as const
    const { rows, retiredPredecessors } = attempts
    if ('operation' in reference) {
      const { operation } = reference
      const content = operationContent(operation)
      if (!content) return { kind: 'invalid' } as const
      const row = rows.find(({ operationId }) => operationId === operation.id)
      if (row && !matchesOperation(row, clientId, operation, content)) return { kind: 'operationConflict' } as const
      return row ? { kind: 'existing', request: row } as const : { kind: 'missing' } as const
    }
    if (!isRequestIdentity(reference.needId)) return { kind: 'invalid' } as const
    const latest = latestAttempt(rows, clientId, reference.needId, retiredPredecessors)
    const row = reference.attempt === 'active' && latest?.status !== 'awaitingProviderResponse'
      && latest?.status !== 'awaitingClientDecision' ? undefined : latest
    return row ? { kind: 'existing', request: row } as const : { kind: 'missing' } as const
  } catch {
    return { kind: 'unavailable' } as const
  }
}

export async function sendFreightRequest(clientId: string, input: SendOperation) {
  try {
    const operation = structuredClone(input)
    return await withAuthMutation(async () => {
      const access = authorizeCommercialClient(clientId)
      if (access.kind !== 'authorized') return access
      const content = operationContent(operation)
      if (!content) return { kind: 'invalid' } as const
      const attempts = readRequests()
      if (!attempts) return { kind: 'collectionUnavailable' } as const
      const { rows, retiredPredecessors, retiredNeeds } = attempts
      const existing = rows.find(({ operationId }) => operationId === operation.id)
      if (existing) return matchesOperation(existing, clientId, operation, content)
        ? { kind: 'existing', request: existing } as const : { kind: 'operationConflict' } as const
      if (rows.some((row) => row.needId === operation.id || requestIdentities(row).includes(operation.id))) {
        return { kind: 'operationConflict' } as const
      }
      const latest = latestAttempt(rows, clientId, operation.needId, retiredPredecessors)
      if (latest?.status === 'awaitingProviderResponse' || latest?.status === 'awaitingClientDecision') {
        return { kind: 'activeConflict', request: latest } as const
      }
      if (latest?.id !== operation.previousAttemptId || (latest && !retryableStatuses.has(latest.status))
        || (!latest && (retiredNeeds.has(operation.needId) || rows.some((row) => row.needId === operation.needId)))) return { kind: 'retryConflict' } as const
      if (latest && latest.status !== 'closedByClient' && providerKey(latest.recipient) === providerKey(operation.selection.provider)) {
        return { kind: 'retryRecipient' } as const
      }
      if (selfContracting(clientId, operation.selection.provider)) return { kind: 'selfContracting' } as const

      const now = new Date()
      const current = revalidateProvider(clientId, operation.draft, operation.selection, now)
      if (current.kind !== 'current') return { kind: 'rejected', reason: current.kind } as const
      const { candidate, result } = current
      if (!sameQuotedTerms(candidate.estimate, operation.accepted)) {
        return { kind: 'changed', candidate, result } as const
      }
      const origin = simulatedPoints.find(({ id }) => id === result.need.originId)
      const destination = simulatedPoints.find(({ id }) => id === result.need.destinationId)
      if (!origin || !destination) return { kind: 'unavailable' } as const
      const createdAt = new Date().toISOString()
      const civilDate = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((part) => String(part).padStart(2, '0')).join('-')
      const request: FreightRequest = {
        id: crypto.randomUUID(), needId: operation.needId,
        ...(operation.previousAttemptId ? { previousAttemptId: operation.previousAttemptId } : {}), operationId: operation.id, clientId,
        recipient: candidate.provider, modality: candidate.modality, category: candidate.category,
        need: result.need, operational: content.operational, origin, destination, clientName: access.name,
        recipientName: candidate.name, estimate: { ...candidate.estimate, civilDate },
        status: 'awaitingProviderResponse', revision: 1, response: null, createdAt, createdBy: clientId,
        initialEvent: { id: crypto.randomUUID(), kind: 'sent', actorId: clientId, at: createdAt },
      }
      let writeFailed = false
      try {
        freightRequestRepository.publish(rows, request)
      } catch {
        writeFailed = true
      }
      const confirmed = recoverFreightRequest(clientId, { operation })
      if (confirmed.kind === 'existing' && confirmed.request.id === request.id) {
        return { kind: 'published', request: confirmed.request } as const
      }
      if (writeFailed && confirmed.kind === 'missing') return { kind: 'writeFailed' } as const
      return { kind: 'indeterminate' } as const
    })
  } catch {
    return { kind: 'unavailable' } as const
  }
}

export function prepareFreightRetry(clientId: string, requestId: string) {
  try {
    if (authorizeCommercialClient(clientId).kind !== 'authorized') return null
    const { rows, retiredPredecessors } = freightRequestRepository.readAttempts()
    const row = rows.find((item) => item.id === requestId && item.clientId === clientId)
    return row && retryableStatuses.has(row.status) && latestAttempt(rows, clientId, row.needId, retiredPredecessors)?.id === row.id ? row : null
  } catch {
    return null
  }
}
