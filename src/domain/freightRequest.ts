import { allowsAgreement, preStart, termsAt, validAftercare } from './freightAftercare'
import type { FreightAftercare } from './freightAftercare'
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

function draftFromHistoricalNeed(value: unknown) {
  if (!record(value) || !isCalendarDate(value.date) || !label(value.originId) || !label(value.destinationId)
    || value.originId === value.destinationId || typeof value.time !== 'string' || typeof value.notes !== 'string') return null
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
      if (!record(d) || !label(d.item) || !positive(d.length) || !positive(d.width) || !positive(d.height)) return null
      Object.assign(draft, { item: d.item, length: formatMeasure(d.length, 1), width: formatMeasure(d.width, 1), height: formatMeasure(d.height, 1) })
    }
  } else return null
  return draft
}

export function historicalNeedDraft(need: FreightNeed): NeedDraft {
  return draftFromHistoricalNeed(need)!
}

function isHistoricalNeed(value: unknown): value is FreightNeed {
  const draft = draftFromHistoricalNeed(value)
  const normalized = draft && normalizeRequestNeed(draft)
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

export type ClientDecisionKind = 'confirmed' | 'declined' | 'closed'
export type ClientDecision = {
  kind: ClientDecisionKind; operationId: string; responseId: string | null; cents: number | null; reason: string
  event: { id: string; actorId: string; at: string; sequence: number }
}

export type ContractedFreight = {
  aftercare?: FreightAftercare
  id: string; requestId: string; needId: string; responseId: string; clientId: string
  recipient: ProviderReference; modality: FreightNeed['modality']; category: VehicleType
  cents: number; currency: 'BRL'; status: keyof typeof freightOperationalStatusLabels; operational?: FreightOperationHistory; autonomousResponsibleId: string | null
  event: { id: string; actorId: string; at: string; sequence: 4 }
}

export const freightOperationalStatusLabels = {
  AGUARDANDO_DESIGNACAO: 'Aguardando designação',
  PRONTO_INICIO: 'Pronto para iniciar',
  EM_EXECUCAO: 'Em execução',
  INTERROMPIDO: 'Interrompido',
  CONCLUIDO: 'Concluído',
  CANCELADO: 'Cancelado',
  ENCERRADO_SEM_CONCLUSAO: 'Encerrado sem conclusão',
} as const

export type ResourcePair = { professionalId: string; vehicleId: string; linkId: string | null }
export type AssignmentSnapshot = {
  driverName: string; plate: string; vehicleName: string; color: string
  modality: FreightNeed['modality']; category: VehicleType
  capacity: { passengers: number } | { grams: number; liters: number }
  verificationId: string | null
}
export type FreightAssignment = ResourcePair & {
  id: string; operationId: string; freightId: string; recipient: ProviderReference
  previousId: string | null; reason: string; date: string; available: true
  snapshot: AssignmentSnapshot
  event: { id: string; kind: 'assigned' | 'replaced'; actorId: string; at: string; sequence: number }
}
export type FreightStatus = keyof typeof freightOperationalStatusLabels
export const freightActions = {
  occurrence: { label: 'Registrar ocorrência', from: ['EM_EXECUCAO', 'INTERROMPIDO'], to: null },
  resume: { label: 'Retomar execução', from: ['INTERROMPIDO'], to: 'EM_EXECUCAO' },
  start: { label: 'Iniciar frete', from: ['PRONTO_INICIO'], to: 'EM_EXECUCAO' },
  interrupt: { label: 'Interromper execução', from: ['EM_EXECUCAO'], to: 'INTERROMPIDO' },
  finish: { label: 'Concluir frete', from: ['EM_EXECUCAO'], to: 'CONCLUIDO' },
  cancel: { label: 'Cancelar frete', from: ['AGUARDANDO_DESIGNACAO', 'PRONTO_INICIO'], to: 'CANCELADO' },
  close: { label: 'Encerrar sem conclusão', from: ['INTERROMPIDO'], to: 'ENCERRADO_SEM_CONCLUSAO' },
} as const satisfies Record<string, { label: string; from: readonly FreightStatus[]; to: FreightStatus | null }>
export type FreightAction = keyof typeof freightActions

export function allowsFreightAction(status: FreightStatus, action: FreightAction) {
  const origins: readonly FreightStatus[] = freightActions[action].from
  return origins.includes(status)
}

export function freightActionDestination(status: FreightStatus, action: FreightAction): FreightStatus {
  return freightActions[action].to ?? status
}

export const occurrenceLabels = {
  vehicle: 'Problema com o veículo',
  driver: 'Imprevisto com o motorista',
  route: 'Condições do percurso',
  pickup: 'Imprevisto com embarque ou coleta',
  dropoff: 'Imprevisto com desembarque ou entrega',
  other: 'Outros',
} as const
export type OccurrenceCategory = keyof typeof occurrenceLabels

export function isOccurrenceCategory(value: unknown): value is OccurrenceCategory {
  return typeof value === 'string' && Object.hasOwn(occurrenceLabels, value)
}

export function canAssignFreight(status: FreightStatus) {
  return status === 'AGUARDANDO_DESIGNACAO' || status === 'PRONTO_INICIO' || status === 'INTERROMPIDO'
}

export function openFreightInterruption(history?: FreightOperationHistory) {
  const transition = history?.events?.findLast(({ action }) => action === 'interrupt' || action === 'resume' || action === 'close')
  return transition?.action === 'interrupt' ? transition.id : null
}

export function isTerminalFreight(status: FreightStatus) {
  return status === 'CONCLUIDO' || status === 'CANCELADO' || status === 'ENCERRADO_SEM_CONCLUSAO'
}

export function occupiesResources(status: FreightStatus) {
  return status === 'EM_EXECUCAO' || status === 'INTERROMPIDO'
}

export type FreightExecutionEvent = {
  id: string; operationId: string; freightId: string; action: FreightAction
  from: FreightStatus; to: FreightStatus; revision: number; sequence: number
  actorId: string; context: string; at: string; assignmentId: string | null
  interruptionId: string | null; reason: string; notes: string; contingency: boolean
  civilDate: string | null; contractedDate: string | null
  declaration: boolean
  occurrenceCategory?: OccurrenceCategory
  delivery: { recipient: string; date: string; time: string; at: string; offsetMinutes: number } | null
}
export type FreightOperationHistory = { revision: number; assignments: FreightAssignment[]; events?: FreightExecutionEvent[] }

export const freightEventLabels: Record<FreightAction, string> = {
  occurrence: 'Ocorrência registrada', resume: 'Retomada registrada',
  start: 'Início registrado', interrupt: 'Interrupção registrada', finish: 'Conclusão declarada',
  cancel: 'Cancelamento registrado', close: 'Encerramento sem conclusão registrado',
}

export function freightExecutionSummary(freight: ContractedFreight) {
  const events = freight.operational?.events ?? []
  return { startedAt: events.find(({ action }) => action === 'start')?.at,
    latest: events.length ? { action: events[events.length - 1].action, at: events[events.length - 1].at } : undefined }
}

export function isFreightAction(value: unknown): value is FreightAction {
  return typeof value === 'string' && Object.hasOwn(freightActions, value)
}

export function isDeliveryTime(value: unknown): value is string {
  return typeof value === 'string' && /^([01][0-9]|2[0-3]):[0-5][0-9](:[0-5][0-9])?$/.test(value)
}

function operationalText(value: unknown): value is string {
  return typeof value === 'string' && value === value.trim() && value.length <= 500
}

function validExecutionEvents(events: unknown[], freight: Record<string, unknown>, need: FreightNeed,
  recipient: ProviderReference, assignments: FreightAssignment[], contractedAt: string) {
  let status: FreightStatus = 'AGUARDANDO_DESIGNACAO'
  let assignment: FreightAssignment | undefined
  let startedAt: string | undefined
  let executorId: string | undefined
  let lastAt = contractedAt
  let interruptionId: string | null = null
  let assignmentIndex = 0
  let eventIndex = 0
  while (assignmentIndex < assignments.length || eventIndex < events.length) {
    const sequence = assignmentIndex + eventIndex + 5
    const next = assignments[assignmentIndex]
    if (next?.event.sequence === sequence) {
      if (!canAssignFreight(status) || next.event.at < lastAt) return false
      assignment = next
      assignmentIndex++
      lastAt = next.event.at
      executorId = undefined
      if (status === 'AGUARDANDO_DESIGNACAO') status = 'PRONTO_INICIO'
      continue
    }
    const event = events[eventIndex++]

    if (!shape(event, ['id', 'operationId', 'freightId', 'action', 'from', 'to', 'revision', 'sequence', 'actorId',
      'context', 'at', 'assignmentId', 'interruptionId', 'reason', 'notes', 'contingency', 'civilDate', 'contractedDate',
      'declaration', 'delivery',
      ...(record(event) && event.action === 'occurrence' ? ['occurrenceCategory'] : [])])
      || !isRequestIdentity(event.id) || !isRequestIdentity(event.operationId) || event.freightId !== freight.id
      || !isFreightAction(event.action) || !allowsFreightAction(status, event.action)
      || event.from !== status || event.to !== freightActionDestination(status, event.action)
      || event.revision !== sequence - 4 || event.sequence !== sequence
      || !label(event.actorId) || !isoInstant(event.at) || event.at < lastAt
      || event.assignmentId !== (assignment?.id ?? null) || event.interruptionId !== (event.action === 'close' || event.action === 'resume' ? interruptionId : null)
      || !operationalText(event.reason) || !operationalText(event.notes) || typeof event.contingency !== 'boolean'
      || event.declaration !== (event.action === 'finish' || event.action === 'close')) return false
    const context = recipient.kind === 'autonomous' ? 'autonomous' : recipient.kind + ':' + recipient.organizationId
    const provider = event.context === context && (recipient.kind !== 'autonomous' || event.actorId === freight.autonomousResponsibleId)
    const executor = recipient.kind === 'autonomous' ? provider : !!assignment && event.context === 'linkedDriver:' + assignment.linkId
    if (event.action === 'cancel') {
      if ((!provider && !(event.context === 'client' && event.actorId === freight.clientId)) || event.contingency) return false
    } else if (event.contingency) {
      if (recipient.kind === 'autonomous' || !provider || (event.action !== 'interrupt' && event.action !== 'close')) return false
    } else if (!(event.action === 'occurrence' && provider) && (!executor || (executorId && executorId !== event.actorId))) return false
    if (executor && !event.contingency && event.action !== 'cancel') executorId = event.actorId
    if (event.action === 'occurrence' && !isOccurrenceCategory(event.occurrenceCategory)) return false
    if (Boolean(event.reason) !== (event.action === 'cancel' || event.action === 'interrupt' || event.action === 'close' || event.action === 'resume' || event.action === 'occurrence')
      || (event.notes && event.action !== 'close' && event.action !== 'finish')) return false
    if (event.action === 'start' || event.action === 'resume') {
      const agreements = (freight.aftercare as FreightAftercare | undefined)?.agreements ?? []
      if (agreements.some((item) => item.revision < (event.revision as number)
        && (!item.decision || item.decision.revision >= (event.revision as number)))) return false
    }
    if (event.action === 'start') {
      const date = termsAt({ date: need.date, time: need.time, cents: freight.cents as number },
        (freight.aftercare as FreightAftercare | undefined)?.agreements ?? [], event.revision as number).date
      if (!assignment || event.civilDate !== date || event.contractedDate !== date) return false
      startedAt = event.at
    } else if (event.civilDate !== null || event.contractedDate !== null) return false
    if (event.action === 'interrupt') interruptionId = event.id as string
    if (event.action === 'close' || event.action === 'resume') {
      if (!interruptionId) return false
      interruptionId = null
    }
    if (event.action === 'finish' && need.modality === 'ENCOMENDA') {
      const delivery = event.delivery
      if (!shape(delivery, ['recipient', 'date', 'time', 'at', 'offsetMinutes']) || !operationalText(delivery.recipient) || !delivery.recipient
        || !isCalendarDate(delivery.date) || !isDeliveryTime(delivery.time) || !isoInstant(delivery.at)
        || typeof delivery.offsetMinutes !== 'number' || !Number.isInteger(delivery.offsetMinutes)
        || Math.abs(delivery.offsetMinutes) > 24 * 60
        || !startedAt || delivery.at < startedAt || delivery.at > event.at) return false
      const local = new Date(Date.parse(delivery.at) - delivery.offsetMinutes * 60_000).toISOString()
      if (!local.startsWith(delivery.date + 'T' + delivery.time)) return false
    } else if (event.delivery !== null) return false
    lastAt = event.at
    status = freightActionDestination(status, event.action)
  }
  return status === freight.status
}

export function assignmentChanges(pair: ResourcePair, previous: ResourcePair) {
  return pair.professionalId !== previous.professionalId || pair.vehicleId !== previous.vehicleId
}

export function assignmentAtConflict(left: Pick<FreightAssignment, 'date' | 'professionalId' | 'vehicleId'>, right: FreightAssignment) {
  return left.date === right.date && (left.professionalId === right.professionalId || left.vehicleId === right.vehicleId)
}

function validFreightOperations(freight: Record<string, unknown>, need: FreightNeed, recipient: ProviderReference, createdAt: string) {
  if (freight.status === 'AGUARDANDO_DESIGNACAO') {
    return !Object.hasOwn(freight, 'operational') && validAgreementHistory(freight, need, [], [], createdAt)
  }
  const operations = freight.operational
  if (!record(operations) || !shape(operations, ['revision', 'assignments', ...(Object.hasOwn(operations, 'events') ? ['events'] : [])])
    || !Array.isArray(operations.assignments)) return false
  const events = Object.hasOwn(operations, 'events') ? operations.events : []
  if (!Array.isArray(events) || (Object.hasOwn(operations, 'events') && !events.length)
    || operations.revision !== operations.assignments.length + events.length) return false
  let previous: FreightAssignment | undefined
  for (const row of operations.assignments) {
    if (!shape(row, ['id', 'operationId', 'freightId', 'recipient', 'previousId', 'reason', 'date', 'available',
      'professionalId', 'vehicleId', 'linkId', 'snapshot', 'event'])
      || !isRequestIdentity(row.id) || !isRequestIdentity(row.operationId) || row.freightId !== freight.id
      || !isProviderReference(row.recipient) || providerKey(row.recipient) !== providerKey(recipient)
      || !label(row.professionalId) || !label(row.vehicleId) || row.available !== true
      || row.previousId !== (previous?.id ?? null)
      || (recipient.kind === 'autonomous'
        ? row.linkId !== null || (!!previous && previous.professionalId !== row.professionalId)
        : !label(row.linkId))
      || typeof row.reason !== 'string' || row.reason.trim() !== row.reason || row.reason.length > 500
      || (previous ? !row.reason || !assignmentChanges(row as unknown as ResourcePair, previous) : row.reason !== '')) return false
    const event = row.event
    if (!shape(event, ['id', 'kind', 'actorId', 'at', 'sequence']) || !isRequestIdentity(event.id)
      || event.kind !== (previous ? 'replaced' : 'assigned') || !label(event.actorId)
      || (recipient.kind === 'autonomous' && event.actorId !== freight.autonomousResponsibleId)
      || !isoInstant(event.at) || event.at < (previous?.event.at ?? createdAt)
      || typeof event.sequence !== 'number' || !Number.isSafeInteger(event.sequence) || event.sequence <= (previous?.event.sequence ?? 4)) return false
    const date = termsAt({ date: need.date, time: need.time, cents: freight.cents as number },
      (freight.aftercare as FreightAftercare | undefined)?.agreements ?? [], event.sequence - 4).date
    if (row.date !== date) return false
    const snap = row.snapshot
    if (!shape(snap, ['driverName', 'plate', 'vehicleName', 'color', 'modality', 'category', 'capacity', 'verificationId'])
      || !label(snap.driverName) || !label(snap.plate) || !label(snap.vehicleName) || !label(snap.color)
      || snap.modality !== need.modality || snap.category !== freight.category
      || (recipient.kind === 'autonomous' ? snap.verificationId !== null : !label(snap.verificationId))) return false
    const capacity = snap.capacity
    if (need.modality === 'PESSOA'
      ? !shape(capacity, ['passengers']) || !positive(capacity.passengers) || capacity.passengers < need.passengers
      : !shape(capacity, ['grams', 'liters']) || !positive(capacity.grams) || !positive(capacity.liters)
        || capacity.grams < need.grams || capacity.liters < need.liters) return false
    previous = row as unknown as FreightAssignment
  }
  const assignments = operations.assignments as FreightAssignment[]
  return validExecutionEvents(events, freight, need, recipient, assignments, createdAt)
    && validAgreementHistory(freight, need, assignments, events as FreightExecutionEvent[], createdAt)
}

function validAgreementHistory(freight: Record<string, unknown>, need: FreightNeed,
  assignments: FreightAssignment[], events: FreightExecutionEvent[], createdAt: string) {
  const aftercare = freight.aftercare as FreightAftercare | undefined
  if (!aftercare) return true
  const stateAt = (revision: number) => events.findLast((item) => item.revision <= revision)?.to
    ?? (assignments[0] && assignments[0].event.sequence - 4 <= revision ? 'PRONTO_INICIO' : 'AGUARDANDO_DESIGNACAO')
  let terms = { date: need.date, time: need.time, cents: freight.cents as number }
  for (const item of aftercare.agreements) {
    const owner = freight.autonomousResponsibleId
    if (!allowsAgreement(stateAt(item.revision)) || item.at < createdAt || (owner && item.actorId !== owner)) return false
    const changedDate = item.terms.date !== terms.date || item.terms.time !== terms.time
    if ((changedDate && !preStart(stateAt(item.revision))) || requestContent(terms) === requestContent(item.terms)) return false
    if (!item.decision) continue
    if (!allowsAgreement(stateAt(item.decision.revision))
      || (owner && item.decision.kind === 'withdrawn' && item.decision.actorId !== owner)) return false
    if (item.decision.kind === 'accepted') {
      if (changedDate && !preStart(stateAt(item.decision.revision))) return false
      terms = item.terms
    }
  }
  if (aftercare.review || aftercare.dispute) {
    const finish = events.findLast(({ action }) => action === 'finish')
    if (!finish || (aftercare.review && aftercare.review.at < finish.at)
      || (aftercare.dispute && aftercare.dispute.at < finish.at)) return false
  }
  return true
}

export const retryableStatuses = new Set<FreightRequest['status']>(['declinedByProvider', 'declinedByClient', 'closedByClient'])
export function latestAttempt(rows: readonly FreightRequest[], clientId: string, needId: string,
  retiredPredecessors: ReadonlySet<string>) {
  const attempts = rows.filter((row) => row.clientId === clientId && row.needId === needId)
  const predecessors = new Set(attempts.map((row) => row.previousAttemptId))
  return attempts.find((row) => !predecessors.has(row.id) && !retiredPredecessors.has(row.id))
}

export type FreightRequest = Omit<LegacyFreightRequest, 'status'> & {
  status: keyof typeof freightRequestStatusLabels; revision: number; response: CommercialResponse | null
  previousAttemptId?: string; decision?: ClientDecision; freight?: ContractedFreight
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

export function isBaseCommercialRequest(value: unknown): value is FreightRequest {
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


export function isCommercialFreightRequest(value: unknown): value is FreightRequest {
  if (!record(value)) return false
  const { previousAttemptId, decision, freight, ...base } = value
  if (Object.hasOwn(value, 'previousAttemptId') && !isRequestIdentity(previousAttemptId)) return false
  if (!Object.hasOwn(value, 'decision')) return !Object.hasOwn(value, 'freight') && isBaseCommercialRequest(base)
  if (!shape(decision, ['kind', 'operationId', 'responseId', 'cents', 'reason', 'event'])
    || !isRequestIdentity(decision.operationId) || typeof decision.reason !== 'string'
    || decision.reason !== decision.reason.trim() || decision.reason.length > responseReasonLimit) return false
  const prior = { ...base, revision: base.response === null ? 1 : 2,
    status: base.response === null ? 'awaitingProviderResponse' : 'awaitingClientDecision' }
  if (!isBaseCommercialRequest(prior) || base.revision !== prior.revision + 1) return false
  const event = decision.event
  if (!shape(event, ['id', 'actorId', 'at', 'sequence']) || !isRequestIdentity(event.id)
    || event.actorId !== prior.clientId || !isoInstant(event.at) || event.sequence !== base.revision
    || decision.responseId !== (prior.response?.id ?? null)) return false
  if (decision.kind === 'closed' || decision.kind === 'declined') {
    return !Object.hasOwn(value, 'freight') && decision.cents === null
      && (decision.kind === 'closed' ? base.status === 'closedByClient' : !!prior.response && base.status === 'declinedByClient')
  }
  if (decision.kind !== 'confirmed' || base.status !== 'contracted' || !prior.response
    || decision.reason !== '' || decision.cents !== prior.response.cents
    || !shape(freight, ['id', 'requestId', 'needId', 'responseId', 'clientId', 'recipient', 'modality', 'category',
      'cents', 'currency', 'status', 'event', 'autonomousResponsibleId',
      ...(record(freight) && Object.hasOwn(freight, 'operational') ? ['operational'] : []),
      ...(record(freight) && Object.hasOwn(freight, 'aftercare') ? ['aftercare'] : [])])
    || !isRequestIdentity(freight.id) || freight.requestId !== prior.id || freight.needId !== prior.needId
    || freight.responseId !== prior.response.id || freight.clientId !== prior.clientId
    || !isProviderReference(freight.recipient) || providerKey(freight.recipient) !== providerKey(prior.recipient)
    || freight.modality !== prior.modality || freight.category !== prior.category || freight.cents !== decision.cents
    || freight.currency !== 'BRL'
    || (Object.hasOwn(freight, 'aftercare') && !validAftercare(freight.aftercare, String(freight.status), prior.clientId,
      Number((freight.operational as FreightOperationHistory | undefined)?.revision ?? 0)))
    || !validFreightOperations(freight, prior.need, prior.recipient, event.at)
    || (prior.recipient.kind === 'autonomous' ? !label(freight.autonomousResponsibleId)
      || freight.autonomousResponsibleId === prior.clientId : freight.autonomousResponsibleId !== null)) return false
  const created = freight.event
  return shape(created, ['id', 'actorId', 'at', 'sequence']) && isRequestIdentity(created.id)
    && created.actorId === event.actorId && created.at === event.at && created.sequence === 4
}
