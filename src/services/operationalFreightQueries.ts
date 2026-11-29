import { currentTerms } from '../domain/freightAftercare'
import { freightEventLabels, freightExecutionSummary, isRequestIdentity, occurrenceLabels, isTerminalFreight } from '../domain/freightRequest'
import type { ContractedFreight, FreightRequest } from '../domain/freightRequest'
import { providerKey } from '../domain/providerReference'
import { activeContextRepository } from '../repositories/activeContextRepository'
import { driverLinkRepository } from '../repositories/driverLinkRepository'
import { InvalidFreightRequests, freightRequestRepository } from '../repositories/freightRequestRepository'
import { organizationRepository } from '../repositories/organizationRepository'
import { sessionRepository } from '../repositories/sessionRepository'
import { readAccountNames } from '../repositories/userRepository'
import { evaluateAssignment } from './assignmentEvaluation'
import { readActiveDriverLink } from './driverLinks'
import { readFact, readProviderFacts } from './providerFacts'

export function operationalFreightProjection(row: FreightRequest, rows: FreightRequest[]) {
  const freight = row.freight
  const history = freight?.operational?.assignments
  const assignment = history?.at(-1)
  if (!freight || !history || !assignment) return undefined
  const historical = { driverName: assignment.snapshot.driverName, vehicleName: assignment.snapshot.vehicleName,
    plate: assignment.snapshot.plate, color: assignment.snapshot.color }
  const replacements = history.slice(1).map(({ event }) => event.at)
  const fallback = { historical, driverName: undefined, vehicle: undefined, replacements,
    assessment: { kind: 'inconclusive' as const } }
  if (isTerminalFreight(freight.status)) return fallback
  try {
    const facts = readProviderFacts(false)
    const key = providerKey(row.recipient)
    const vehicle = facts.vehicles.kind === 'known'
      ? facts.vehicles.value.get(key)?.find(({ id }) => id === assignment.vehicleId) : undefined
    const currentVehicle = vehicle && { vehicleName: vehicle.brand + ' ' + vehicle.model, plate: vehicle.plate, color: vehicle.color }
    const namesFact = readFact(readAccountNames)
    const names = namesFact.kind === 'known' ? namesFact.value : undefined
    const profiles = facts.professionals.kind === 'known' ? facts.professionals.value : undefined
    const driverId = profiles && [...profiles.byAccount].find(([, profile]) => profile.id === assignment.professionalId)?.[0]
    const driverName = driverId ? names?.get(driverId) : undefined
    const identifiers = { historical, driverName, vehicle: currentVehicle, replacements }
    if (!names) return { ...fallback, ...identifiers }
    const provider = row.recipient
    const registration = provider.kind === 'autonomous' ? profiles?.registrations.get(provider.providerId) : undefined
    const organizationsFact = provider.kind === 'autonomous' ? undefined : readFact(() => organizationRepository.read())
    if (organizationsFact?.kind === 'unavailable') return { ...fallback, ...identifiers }
    const organizations = organizationsFact?.value
    const organization = provider.kind === 'autonomous' ? undefined : organizations?.organizations.find(({ id, kind }) =>
      id === provider.organizationId && kind === provider.kind)
    const responsible = provider.kind === 'autonomous' ? freight.autonomousResponsibleId
      : organizations?.responsibilities.find(({ organizationId }) => organizationId === organization?.id)?.userId
    const intendedModalities = (registration ?? organization)?.intendedModalities
    if (!responsible || !names.has(responsible) || !intendedModalities) return { ...fallback, ...identifiers,
      assessment: profiles || provider.kind !== 'autonomous' ? { kind: 'ineligible' as const, reason: 'provider' as const } : fallback.assessment }
    const result = evaluateAssignment({ row, rows, freight, scope: { provider, userId: responsible,
      label: names.get(responsible) ?? historical.driverName, intendedModalities } }, assignment, new Date(), facts, freight.status !== 'PRONTO_INICIO' ? 'current' : 'planned')
    const assessment = {
      kind: result.kind,
      ...(result.kind === 'ineligible' ? { reason: result.reason } : {}),
      ...('category' in result && result.category ? { reasons: result.category.reasons, compatibilityReasons: result.category.compatibilityReasons } : {}),
    }
    return { ...identifiers, assessment }
  } catch {
    return fallback
  }
}

export type OperationalFreightProjection = NonNullable<ReturnType<typeof operationalFreightProjection>>

export function freightTimeline(freight: ContractedFreight, audience: 'client' | 'provider' | 'linkedDriver', driverId?: string) {
  const history = freight.operational
  const currentId = history?.assignments.at(-1)?.id
  return [
    ...(history?.assignments.map(({ id, event, snapshot, reason }) => ({
      id: event.id, sequence: event.sequence, at: event.at,
      label: event.kind === 'assigned' ? 'Designação registrada' : 'Recursos substituídos',
      resources: audience !== 'linkedDriver' || id === currentId
        ? [snapshot.driverName, snapshot.vehicleName, snapshot.plate].join(' · ') : undefined,
      description: audience === 'provider' ? reason : undefined,
    })) ?? []),
    ...(history?.events?.map((event) => ({
      id: event.id, sequence: event.sequence, at: event.at,
      label: event.occurrenceCategory ? freightEventLabels[event.action] + ' · ' + occurrenceLabels[event.occurrenceCategory]
        : freightEventLabels[event.action],
      resources: undefined,
      description: audience === 'provider' || (audience === 'linkedDriver' && event.actorId === driverId
        && event.assignmentId === currentId) ? [event.reason, event.notes].filter(Boolean).join(' · ') : undefined,
    })) ?? []),
  ].sort((left, right) => left.sequence - right.sequence)
}

export function linkedFreightActor() {
  const session = sessionRepository.read()
  const selection = activeContextRepository.read()
  if (!session || selection?.userId !== session.userId || !selection.contextKey.startsWith('linkedDriver:')) return { kind: 'denied' } as const
  const linkId = selection.contextKey.slice('linkedDriver:'.length)
  const access = readActiveDriverLink(session.userId, linkId)
  if (access.kind !== 'ready') return { kind: access.kind === 'storageError' ? 'unavailable' : 'denied' } as const
  const link = driverLinkRepository.read().links.find((item) => item.id === linkId && item.status === 'active')
  if (!link || link.acceptedBy !== session.userId) return { kind: 'denied' } as const
  return { kind: 'ready', link, userId: session.userId, context: selection.contextKey } as const
}

export function queryDriverFreights(id?: string) {
  try {
    const actor = linkedFreightActor()
    if (actor.kind !== 'ready') return actor
    const { link } = actor
    const rows = freightRequestRepository.read()
    const data = rows.flatMap((row) => {
      const freight = row.freight
      const item = freight?.operational?.assignments.at(-1)
      if (!freight || isTerminalFreight(freight.status) || !item || item.linkId !== link.id || item.professionalId !== link.professionalId
        || providerKey(row.recipient) !== providerKey(link.organization)
        || (id !== undefined && (!isRequestIdentity(id) || freight.id !== id))) return []
      const resource = operationalFreightProjection(row, rows)!
      const point = ({ label, municipality, uf }: FreightRequest['origin']) => ({ label, municipality, uf })
      return [{ id: freight.id, status: freight.status, category: row.category, need: { ...row.need, date: currentTerms(row).date, time: currentTerms(row).time },
        origin: point(row.origin), destination: point(row.destination), meters: row.estimate.meters,
        operational: row.operational, vehicle: resource.vehicle, historicalVehicle: {
          vehicleName: resource.historical.vehicleName, plate: resource.historical.plate, color: resource.historical.color },
        assessment: resource.assessment.kind, availabilityAt: item.event.at,
        execution: freightExecutionSummary(freight), timeline: id && freightTimeline(freight, 'linkedDriver', actor.userId), revision: freight.operational?.revision ?? 0, assignmentId: item.id }]
    }).sort((a, b) => a.need.date.localeCompare(b.need.date) || a.id.localeCompare(b.id))
    return id && !data.length ? { kind: 'notFound' } as const
      : { kind: 'ready', data } as const
  } catch (error) {
    return { kind: error instanceof InvalidFreightRequests ? 'inconsistent' : 'unavailable' } as const
  }
}
