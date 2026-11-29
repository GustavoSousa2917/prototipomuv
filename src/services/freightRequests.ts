import { isRequestCategory, isRequestIdentity, isRequestTerms, normalizeOperationalDetails, normalizeRequestNeed, requestContent } from '../domain/freightRequest'
import type { FreightRequest, OperationalDetails } from '../domain/freightRequest'
import type { NeedDraft } from '../domain/freightNeed'
import { isProviderReference, providerKey } from '../domain/providerReference'
import type { ProviderReference } from '../domain/providerReference'
import { autonomousProviderRepository } from '../repositories/autonomousProviderRepository'
import { freightRequestRepository } from '../repositories/freightRequestRepository'
import { organizationRepository } from '../repositories/organizationRepository'
import { withAuthMutation } from './authMutation'
import { authorizeCommercialClient, revalidateProvider, sameQuotedTerms } from './providerSearch'
import type { SearchCandidate, SelectionReference } from './providerSearch'
import { simulatedPoints } from './simulatedDistance'

export type SendOperation = {
  id: string; needId: string; draft: NeedDraft; selection: SelectionReference; operational: OperationalDetails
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
  if (!isRequestIdentity(operation.id) || !isRequestIdentity(operation.needId) || operation.id === operation.needId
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
    && providerKey(row.recipient) === providerKey(operation.selection.provider) && row.category === operation.selection.category
    && row.modality === operation.selection.modality && sameQuotedTerms(row.estimate, operation.accepted)
    && requestContent(row.need) === requestContent(content.need)
    && requestContent(row.operational) === requestContent(content.operational)
}

function readRequests() {
  try {
    return freightRequestRepository.read()
  } catch {
    return null
  }
}

export function recoverFreightRequest(clientId: string, reference: { needId: string } | { operation: SendOperation }) {
  try {
    const access = authorizeCommercialClient(clientId)
    if (access.kind !== 'authorized') return access
    const rows = readRequests()
    if (!rows) return { kind: 'collectionUnavailable' } as const
    if ('operation' in reference) {
      const { operation } = reference
      const content = operationContent(operation)
      if (!content) return { kind: 'invalid' } as const
      const row = rows.find(({ operationId }) => operationId === operation.id)
      if (row && !matchesOperation(row, clientId, operation, content)) return { kind: 'operationConflict' } as const
      return row ? { kind: 'existing', request: row } as const : { kind: 'missing' } as const
    }
    if (!isRequestIdentity(reference.needId)) return { kind: 'invalid' } as const
    const row = rows.find((item) => item.clientId === clientId && item.needId === reference.needId)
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
      const rows = readRequests()
      if (!rows) return { kind: 'collectionUnavailable' } as const
      const existing = rows.find(({ operationId }) => operationId === operation.id)
      if (existing) return matchesOperation(existing, clientId, operation, content)
        ? { kind: 'existing', request: existing } as const : { kind: 'operationConflict' } as const
      const active = rows.find((row) => row.clientId === clientId && row.needId === operation.needId)
      if (active) return { kind: 'activeConflict', request: active } as const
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
        id: crypto.randomUUID(), needId: operation.needId, operationId: operation.id, clientId,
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
