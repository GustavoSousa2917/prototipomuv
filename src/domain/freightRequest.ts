import { isCalendarDate } from './driverProfessional'
import { initialNeedDraft, validateFreightNeed } from './freightNeed'
import type { FreightNeed, NeedDraft } from './freightNeed'
import { isProviderReference, providerKey } from './providerReference'
import type { ProviderReference } from './providerReference'
import { estimateTariff, isTariffAmounts } from './tariff'
import { formatMeasure, vehicleTypes } from './vehicle'
import type { VehicleType } from './vehicle'

export const operationalLimits = { reference: 120, instructions: 300 } as const
export type OperationalPoint = { reference: string; instructions: string }
export type OperationalDetails = { origin: OperationalPoint; destination: OperationalPoint }
export const emptyOperationalDetails: OperationalDetails = {
  origin: { reference: '', instructions: '' }, destination: { reference: '', instructions: '' },
}

type Terms = { meters: number; cents: number; currency: 'BRL' }
export type RequestPoint = {
  id: string; label: string; municipalityCode: string; municipality: string; uf: string
}
export type RequestEstimate = Terms & {
  routeId: string; originId: string; destinationId: string; catalogVersion: string; source: 'simulated'
  tariffId: string; tariffRevision: number; minimumFareCents: number; ratePerKilometerCents: number
  rule: 'DEC-049'; evaluatedAt: string; civilDate: string
}

export type LegacyFreightRequest = {
  id: string; needId: string; operationId: string; clientId: string; recipient: ProviderReference
  modality: FreightNeed['modality']; category: VehicleType
  need: FreightNeed; operational: OperationalDetails
  origin: RequestPoint; destination: RequestPoint; clientName: string; recipientName: string
  estimate: RequestEstimate; status: 'awaitingProviderResponse'
  createdAt: string; createdBy: string
  initialEvent: { id: string; kind: 'sent'; at: string; actorId: string }
}

function record(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === 'object' && !Array.isArray(value)
}

function shape(value: unknown, keys: readonly string[]): value is Record<string, unknown> {
  return record(value) && Object.keys(value).length === keys.length && keys.every((key) => Object.hasOwn(value, key))
}

function label(value: unknown): value is string {
  return typeof value === 'string' && value.trim() === value && value.length > 0
}

export function isRequestIdentity(value: unknown): value is string {
  return typeof value === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(value)
}

export function isRequestCategory(value: unknown): value is VehicleType {
  return typeof value === 'string' && Object.hasOwn(vehicleTypes, value)
}

function positive(value: unknown): value is number {
  return typeof value === 'number' && Number.isSafeInteger(value) && value > 0
}

export function isRequestTerms(value: unknown): value is Terms {
  return shape(value, ['meters', 'cents', 'currency']) && positive(value.meters)
    && positive(value.cents) && value.currency === 'BRL'
}

export function normalizeOperationalDetails(value: unknown): OperationalDetails | null {
  if (!shape(value, ['origin', 'destination'])) return null
  function normalize(point: unknown) {
    if (!shape(point, ['reference', 'instructions']) || typeof point.reference !== 'string' || typeof point.instructions !== 'string') return null
    const reference = point.reference.trim()
    const instructions = point.instructions.trim()
    return reference.length <= operationalLimits.reference && instructions.length <= operationalLimits.instructions
      ? { reference, instructions } : null
  }
  const origin = normalize(value.origin)
  const destination = normalize(value.destination)
  return origin && destination ? { origin, destination } : null
}

// Stable property order for comparing validated JSON snapshots.
export function requestContent(value: unknown) {
  return JSON.stringify(value, (_, entry: unknown) => record(entry)
    ? Object.fromEntries(Object.keys(entry).sort().map((key) => [key, entry[key]])) : entry)
}

export function normalizeRequestNeed(draft: NeedDraft) {
  // Validate the content separately from current eligibility so a replay can recover historical requests.
  return isCalendarDate(draft.date) ? validateFreightNeed(draft, new Date(draft.date + 'T12:00:00')) : null
}

function isHistoricalNeed(value: unknown): value is FreightNeed {
  if (!record(value) || !isCalendarDate(value.date) || !label(value.originId) || !label(value.destinationId)
    || value.originId === value.destinationId || typeof value.time !== 'string' || typeof value.notes !== 'string') return false
  const draft = { ...initialNeedDraft, originId: value.originId, destinationId: value.destinationId,
    date: value.date, time: value.time, notes: value.notes }
  if (value.modality === 'PESSOA' && positive(value.passengers) && typeof value.luggage === 'string') {
    draft.passengers = String(value.passengers)
    draft.luggage = value.luggage
  } else if (value.modality === 'ENCOMENDA' && label(value.description) && positive(value.packages)
    && positive(value.grams) && positive(value.liters) && value.commonService === true) {
    Object.assign(draft, { modality: 'ENCOMENDA', description: value.description, packages: String(value.packages),
      weight: formatMeasure(value.grams, 3), volume: formatMeasure(value.liters, 3), commonService: true })
    if (value.dimensions !== undefined) {
      const d = value.dimensions
      if (!record(d) || !label(d.item) || !positive(d.length) || !positive(d.width) || !positive(d.height)) return false
      Object.assign(draft, { item: d.item, length: formatMeasure(d.length, 1), width: formatMeasure(d.width, 1), height: formatMeasure(d.height, 1) })
    }
  } else return false
  const normalized = normalizeRequestNeed(draft)
  return normalized?.kind === 'valid' && requestContent(normalized.need) === requestContent(value)
}

function isPoint(value: unknown): value is RequestPoint {
  return shape(value, ['id', 'label', 'municipalityCode', 'municipality', 'uf'])
    && label(value.id) && label(value.label) && label(value.municipality)
    && typeof value.municipalityCode === 'string' && /^\d{7}$/.test(value.municipalityCode)
    && typeof value.uf === 'string' && /^[A-Z]{2}$/.test(value.uf)
}

function isoInstant(value: unknown): value is string {
  return typeof value === 'string' && Number.isFinite(Date.parse(value)) && new Date(value).toISOString() === value
}

function isEstimate(value: unknown, need: FreightNeed): value is RequestEstimate {
  if (!shape(value, ['routeId', 'originId', 'destinationId', 'catalogVersion', 'source', 'meters', 'tariffId',
    'tariffRevision', 'minimumFareCents', 'ratePerKilometerCents', 'currency', 'cents', 'rule', 'evaluatedAt', 'civilDate'])
    || !label(value.routeId) || !label(value.catalogVersion) || !label(value.tariffId) || !positive(value.tariffRevision)
    || value.originId !== need.originId || value.destinationId !== need.destinationId
    || !positive(value.meters) || !positive(value.cents) || !isTariffAmounts(value)
    || value.rule !== 'DEC-049' || value.currency !== 'BRL' || value.source !== 'simulated'
    || !isoInstant(value.evaluatedAt) || !isCalendarDate(value.civilDate) || value.civilDate > need.date) return false
  const result = estimateTariff(value, value.meters)
  return result.kind === 'estimated' && result.cents === value.cents
}

export function isFreightRequest(value: unknown): value is LegacyFreightRequest {
  if (!shape(value, ['id', 'needId', 'operationId', 'clientId', 'recipient', 'modality', 'category', 'need',
    'operational', 'origin', 'destination', 'clientName', 'recipientName', 'estimate', 'status',
    'createdAt', 'createdBy', 'initialEvent'])
    || !isRequestIdentity(value.id) || !isRequestIdentity(value.needId) || !isRequestIdentity(value.operationId)
    || new Set([value.id, value.needId, value.operationId]).size !== 3
    || !label(value.clientId) || value.createdBy !== value.clientId || !isProviderReference(value.recipient)
    || !label(value.clientName) || !label(value.recipientName) || !isRequestCategory(value.category)
    || value.status !== 'awaitingProviderResponse' || !isoInstant(value.createdAt)
    || !isHistoricalNeed(value.need) || value.modality !== value.need.modality
    || !isPoint(value.origin) || !isPoint(value.destination)
    || value.origin.id !== value.need.originId || value.destination.id !== value.need.destinationId
    || !isEstimate(value.estimate, value.need) || value.estimate.evaluatedAt > value.createdAt) return false
  const operational = normalizeOperationalDetails(value.operational)
  const event = value.initialEvent
  return !!operational && requestContent(operational) === requestContent(value.operational)
    && shape(event, ['id', 'kind', 'at', 'actorId']) && isRequestIdentity(event.id)
    && ![value.id, value.needId, value.operationId].includes(event.id)
    && event.kind === 'sent' && event.at === value.createdAt && event.actorId === value.clientId
}


export const freightRequestStatusLabels = {
  awaitingProviderResponse: 'Aguardando resposta do prestador',
  awaitingClientDecision: 'Aguardando decisão do cliente',
  declinedByProvider: 'Recusada pelo prestador',
  declinedByClient: 'Recusada pelo cliente',
  closedByClient: 'Encerrada pelo cliente',
  contracted: 'Contratada',
} as const

export const responseLabels = {
  agreed: 'Concordância registrada',
  countered: 'Contraproposta registrada',
  declined: 'Recusa do prestador',
} as const

export type ResponseKind = keyof typeof responseLabels
export const responseReasonLimit = 500

export type CommercialResponse = {
  id: string; requestId: string; kind: ResponseKind; recipient: ProviderReference
  actorId: string; at: string; cents: number | null; currency: 'BRL' | null; reason: string
  estimateReference: string; operationId: string
  event: { id: string; kind: ResponseKind; actorId: string; at: string; sequence: 2 }
}

export type FreightRequest = Omit<LegacyFreightRequest, 'status'> & {
  status: keyof typeof freightRequestStatusLabels; revision: number; response: CommercialResponse | null
}

export function upgradeFreightRequest(row: LegacyFreightRequest): FreightRequest {
  return { ...row, revision: 1, response: null }
}

export function legacySnapshot(row: FreightRequest): LegacyFreightRequest {
  const { id, needId, operationId, clientId, recipient, modality, category, need, operational, origin,
    destination, clientName, recipientName, estimate, createdAt, createdBy, initialEvent } = row
  return { id, needId, operationId, clientId, recipient, modality, category, need, operational, origin,
    destination, clientName, recipientName, estimate, createdAt, createdBy, initialEvent, status: 'awaitingProviderResponse' }
}

export function isCommercialFreightRequest(value: unknown): value is FreightRequest {
  if (!record(value) || !Object.hasOwn(value, 'revision') || !Object.hasOwn(value, 'response')) return false
  const { revision, response, ...row } = value
  const initial = { ...row, status: 'awaitingProviderResponse' }
  if (!isFreightRequest(initial)) return false
  if (revision === 1) return response === null && row.status === initial.status
  if (revision !== 2 || !shape(response, ['id', 'requestId', 'kind', 'recipient', 'actorId', 'at', 'cents',
    'currency', 'reason', 'estimateReference', 'operationId', 'event'])
    || !isRequestIdentity(response.id) || !isRequestIdentity(response.operationId)
    || response.requestId !== initial.id || response.estimateReference !== initial.operationId
    || !isProviderReference(response.recipient) || providerKey(response.recipient) !== providerKey(initial.recipient)
    || !isoInstant(response.at) || !label(response.actorId)
    || typeof response.reason !== 'string' || response.reason.trim() !== response.reason
    || response.reason.length > responseReasonLimit) return false
  const event = response.event
  if (!shape(event, ['id', 'kind', 'actorId', 'at', 'sequence']) || !isRequestIdentity(event.id)
    || event.kind !== response.kind || event.actorId !== response.actorId || event.at !== response.at || event.sequence !== 2) return false
  if (new Set([initial.id, initial.needId, initial.operationId, initial.initialEvent.id, response.id, response.operationId, event.id]).size !== 7) return false
  if (response.kind === 'declined') {
    return row.status === 'declinedByProvider' && response.cents === null && response.currency === null
  }
  if (row.status !== 'awaitingClientDecision' || response.currency !== 'BRL' || !positive(response.cents)) return false
  return response.kind === 'agreed' ? response.cents === initial.estimate.cents && response.reason === ''
    : response.kind === 'countered' && response.cents !== initial.estimate.cents && response.reason.length > 0
}
