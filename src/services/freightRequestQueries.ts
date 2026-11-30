import { contractedFreightRoutes, freightRequestRoutes } from '../constants/environmentRoutes'
import { lostPropertyStorageKey } from '../repositories/lostPropertyRepository'
import { currentTerms, termsAt } from '../domain/freightAftercare'
import { freightTimeline, operationalFreightProjection } from './operationalFreightQueries'
import { driverLinkStorageKey } from '../repositories/driverLinkRepository'
import { driverVerificationStorageKey } from '../repositories/driverVerificationRepository'
import { providerAuthorizationStorageKey } from '../repositories/providerAuthorizationRepository'
import { serviceRegionStorageKey } from '../repositories/serviceRegionRepository'
import { vehicleStorageKey } from '../repositories/vehicleRepository'
import { contextKey, isAccessAssignment, resolveContexts } from '../domain/accountAccess'
import { freightEventLabels, freightExecutionSummary, freightOperationalStatusLabels, freightRequestStatusLabels, responseLabels, isRequestIdentity, latestAttempt, retryableStatuses } from '../domain/freightRequest'
import type { FreightRequest, RequestPoint } from '../domain/freightRequest'
import { providerKey } from '../domain/providerReference'
import type { ProviderReference } from '../domain/providerReference'
import { readAccessAssignments, accessAssignmentStorageKey } from '../repositories/accessAssignmentRepository'
import { activeContextRepository } from '../repositories/activeContextRepository'
import { autonomousProviderRepository } from '../repositories/autonomousProviderRepository'
import { autonomousProviderStorageKey, driverProfessionalStorageKey } from '../repositories/driverProfessionalRepository'
import { DivergentFreightRequests, InvalidFreightRequests, freightRequestRepository, freightRequestStorageKey, legacyFreightRequestStorageKey } from '../repositories/freightRequestRepository'
import { organizationRepository, organizationStorageKey } from '../repositories/organizationRepository'
import { sessionRepository, sessionStorageKey } from '../repositories/sessionRepository'
import { readAccountNames, userStorageKey } from '../repositories/userRepository'

export const requestQueryStorageKeys: ReadonlySet<string> = new Set([
  lostPropertyStorageKey, freightRequestStorageKey, legacyFreightRequestStorageKey, sessionStorageKey, userStorageKey, accessAssignmentStorageKey,
  organizationStorageKey, autonomousProviderStorageKey, driverProfessionalStorageKey,
  driverLinkStorageKey, driverVerificationStorageKey, providerAuthorizationStorageKey, serviceRegionStorageKey, vehicleStorageKey,
])

export type RequestAudience = 'client' | ProviderReference['kind']

type Scope = { kind: 'client'; id: string } | { kind: 'provider'; provider: ProviderReference; label: string; userId: string; contextKey: string; intendedModalities: FreightRequest['modality'][] }

export function resolveRequestScope(audience: RequestAudience): Scope | null {
  const session = sessionRepository.read()
  if (!session) return null
  const selection = activeContextRepository.read()
  if (!selection || selection.userId !== session.userId) return null
  const assignments = readAccessAssignments()
  if (!Array.isArray(assignments) || !assignments.every(isAccessAssignment)) throw new Error('Atribuições indisponíveis.')
  if (!resolveContexts(session.userId, assignments).some(({ kind }) => kind === 'client')) return null
  const name = readAccountNames().get(session.userId)
  if (!name) return null
  if (audience === 'client') return selection.contextKey === 'client' ? { kind: 'client', id: session.userId } : null
  if (audience === 'autonomous') {
    if (selection.contextKey !== 'autonomous') return null
    const registration = autonomousProviderRepository.findByUserId(session.userId)
    return registration ? { kind: 'provider', provider: { kind: 'autonomous', providerId: registration.id }, label: name, userId: session.userId, contextKey: selection.contextKey, intendedModalities: registration.intendedModalities } : null
  }
  if (!selection.contextKey.startsWith(audience + ':')) return null
  const { organizations, responsibilities } = organizationRepository.read()
  const organization = organizations.find(({ kind, id }) => kind === audience
    && contextKey({ kind, organizationId: id }) === selection.contextKey)
  if (!organization || !responsibilities.some(({ organizationId, userId }) => organizationId === organization.id
    && userId === session.userId)) return null
  return {
    kind: 'provider', provider: { kind: organization.kind, organizationId: organization.id },
    label: organization.tradeName || organization.legalName, userId: session.userId, contextKey: selection.contextKey,
    intendedModalities: organization.intendedModalities,
  }
}

function point({ label, municipality, uf }: RequestPoint) {
  return { label, municipality, uf }
}

function summarize(row: FreightRequest, scope: Scope, collection?: FreightRequest[], freightOnly = false) {
  const terms = freightOnly ? currentTerms(row) : null
  const resource = collection && operationalFreightProjection(row, collection)
  return {
    resource: resource && { ...resource, assessment: scope.kind === 'client' ? { kind: resource.assessment.kind } : resource.assessment },
    id: row.id, modality: row.modality, category: row.category, status: row.status,
    origin: point(row.origin), destination: point(row.destination),
    requestedDate: terms?.date ?? row.need.date, sentAt: row.createdAt, cents: row.estimate.cents,
    freight: row.freight && { id: row.freight.id, cents: terms?.cents ?? row.freight.cents, at: row.freight.event.at, status: row.freight.status, execution: freightExecutionSummary(row.freight) },
    counterpart: scope.kind === 'client' ? row.recipientName : row.freight ? row.clientName : undefined,
    recipient: scope.kind === 'client' ? { name: row.recipientName, kind: row.recipient.kind } : undefined,
  }
}

function describe(row: FreightRequest, scope: Scope, rows: FreightRequest[], retiredPredecessors: ReadonlySet<string>, collection?: FreightRequest[]) {
  const terms = collection ? currentTerms(row) : null
  const { date, time } = terms ?? row.need
  const { notes } = row.need
  const operationalEvent = row.freight?.operational?.events?.at(-1)
  const need = row.need.modality === 'PESSOA'
    ? { modality: row.need.modality, date, time, notes, passengers: row.need.passengers, luggage: row.need.luggage }
    : { modality: row.need.modality, date, time, notes, description: row.need.description, packages: row.need.packages,
        grams: row.need.grams, liters: row.need.liters, commonService: row.need.commonService, dimensions: row.need.dimensions }
  return {
    ...summarize(row, scope, collection, Boolean(collection)), need, operational: row.operational, revision: row.revision,
    freight: row.freight && { id: row.freight.id, cents: terms?.cents ?? row.freight.cents, at: row.freight.event.at, status: row.freight.status, execution: freightExecutionSummary(row.freight),
      ...(scope.kind === 'provider' ? { operationalRevision: row.freight.operational?.revision ?? 0,
        assignments: row.freight.operational?.assignments.map(({ id, professionalId, vehicleId, linkId, reason, date, snapshot, event }) => ({
          id, professionalId, vehicleId, linkId, reason, date, at: event.at,
          snapshot: { driverName: snapshot.driverName, plate: snapshot.plate, vehicleName: snapshot.vehicleName,
            color: snapshot.color, capacity: snapshot.capacity },
        })) } : {}),
    },
    timeline: collection && row.freight && freightTimeline(row.freight, scope.kind),
    operationalResult: operationalEvent && {
      action: operationalEvent.action, at: operationalEvent.at,
      ...(scope.kind === 'provider' && operationalEvent.reason ? { reason: operationalEvent.reason } : {}),
      ...(operationalEvent.delivery ? { recipient: operationalEvent.delivery.recipient,
        deliveryDate: operationalEvent.delivery.date, deliveryTime: operationalEvent.delivery.time } : {}),
    },
    responseId: scope.kind === 'client' ? row.response?.id ?? null : null,
    decision: row.decision && { kind: row.decision.kind, at: row.decision.event.at, reason: row.decision.reason },
    canRetry: scope.kind === 'client' && retryableStatuses.has(row.status) && latestAttempt(rows, scope.id, row.needId, retiredPredecessors)?.id === row.id,
    previousAttemptId: scope.kind === 'client' && rows.some(({ id }) => id === row.previousAttemptId) ? row.previousAttemptId : undefined,
    nextAttemptId: scope.kind === 'client' ? rows.find((attempt) => attempt.previousAttemptId === row.id)?.id : undefined,
    response: row.response && { kind: row.response.kind, at: row.response.at, cents: row.response.cents, reason: row.response.reason },

    clientName: scope.kind === 'provider' ? row.clientName : undefined,
    estimate: { meters: row.estimate.meters, minimumFareCents: row.estimate.minimumFareCents,
      ratePerKilometerCents: row.estimate.ratePerKilometerCents },
    sentEventAt: row.initialEvent.at,
  }
}

function query<T>(audience: RequestAudience, project: (rows: FreightRequest[], scope: Scope, collection: FreightRequest[], retiredPredecessors: ReadonlySet<string>) => T) {
  try {
    const scope = resolveRequestScope(audience)
    if (!scope) return { kind: 'denied' } as const
    const recipientKey = scope.kind === 'provider' ? providerKey(scope.provider) : null
    const { rows: collection, retiredPredecessors } = freightRequestRepository.readAttempts()
    const rows = collection.filter((row) => scope.kind === 'client'
      ? row.clientId === scope.id : providerKey(row.recipient) === recipientKey)
    return { kind: 'ready', data: project(rows, scope, collection, retiredPredecessors), contextLabel: scope.kind === 'provider' ? scope.label : undefined } as const
  } catch (error) {
    if (error instanceof DivergentFreightRequests) return { kind: 'divergent' } as const
    return error instanceof InvalidFreightRequests ? { kind: 'inconsistent' } as const : { kind: 'unavailable' } as const
  }
}

function list(audience: RequestAudience, freightOnly = false) {
  return query(audience, (rows, scope, collection) => rows.filter((row) => !freightOnly || row.freight)
    .sort((a, b) => (freightOnly
      ? b.freight!.event.at.localeCompare(a.freight!.event.at) || a.freight!.id.localeCompare(b.freight!.id)
      : b.createdAt.localeCompare(a.createdAt) || a.id.localeCompare(b.id)))
    .map((row) => summarize(row, scope, freightOnly && scope.kind === 'client' ? collection : undefined, freightOnly)))
}

function detail(audience: RequestAudience, id: string, freightOnly = false) {
  const result = query(audience, (rows, scope, collection, retiredPredecessors) => {
    const row = isRequestIdentity(id) ? rows.find((item) => (freightOnly ? item.freight?.id : item.id) === id) : undefined
    return row && describe(row, scope, rows, retiredPredecessors, freightOnly ? collection : undefined)
  })
  if (result.kind !== 'ready') return result
  return result.data ? { ...result, data: result.data } : { kind: 'notFound' } as const
}

export const listClientFreightRequests = () => list('client')
export const readClientFreightRequest = (id: string) => detail('client', id)
export const listProviderFreightRequests = (profile: ProviderReference['kind']) => list(profile)
export const readProviderFreightRequest = (profile: ProviderReference['kind'], id: string) => detail(profile, id)

export type FreightRequestListItem = ReturnType<typeof summarize>
export type FreightRequestDetail = ReturnType<typeof describe>

export const listContractedFreights = (audience: RequestAudience) => list(audience, true)
export const readContractedFreight = (audience: RequestAudience, id: string) => detail(audience, id, true)

type HistoryRecord = {
  id: string; title: string; status: string; at: string; date: string; time: string; cents: number | null
  to: string; route: string; counterpart: string; modality: FreightRequest['modality']
}

export function queryFreightHistory(audience: RequestAudience) {
  return query(audience, (rows) => rows.flatMap((row) => {
    const freight = row.freight
    const requestTo = freightRequestRoutes[audience] + '/' + row.id
    const route = row.origin.label + ' → ' + row.destination.label
    const counterpart = audience === 'client' ? row.recipientName : row.clientName
    const base = { modality: row.modality, route, counterpart }
    const records: HistoryRecord[] = [{
      ...base, id: row.initialEvent.id, title: 'Solicitação enviada',
      status: freightRequestStatusLabels[row.status], at: row.initialEvent.at,
      date: row.need.date, time: row.need.time, cents: null, to: requestTo,
    }]
    if (row.response) records.push({
      ...base, id: row.response.event.id, title: 'Resposta comercial',
      status: responseLabels[row.response.kind], at: row.response.at, date: row.need.date, time: row.need.time,
      cents: null, to: requestTo,
    })
    if (!freight) return records
    const to = contractedFreightRoutes[audience] + '/' + freight.id
    const original = { date: row.need.date, time: row.need.time, cents: freight.cents }
    records.push({ ...base, id: freight.event.id, title: 'Contratação',
      status: 'Contratada', at: freight.event.at, date: original.date, time: original.time, cents: original.cents, to })
    for (const agreement of freight.aftercare?.agreements ?? []) {
      const decision = agreement.decision
      if (decision?.kind !== 'accepted') continue
      records.push({ ...base, id: decision.id, title: 'Condições alteradas', status: 'Alteração aceita',
        at: decision.at, date: agreement.terms.date, time: agreement.terms.time, cents: agreement.terms.cents, to })
    }
    for (const event of freight.operational?.events ?? []) {
      if (event.action === 'occurrence') continue
      const terms = termsAt(original, freight.aftercare?.agreements ?? [], event.revision)
      records.push({ ...base, id: event.id, title: freightEventLabels[event.action],
        status: freightOperationalStatusLabels[event.to], at: event.at, date: terms.date, time: terms.time, cents: terms.cents, to })
    }
    return records
  }).sort((a, b) => b.at.localeCompare(a.at) || a.id.localeCompare(b.id)))
}
