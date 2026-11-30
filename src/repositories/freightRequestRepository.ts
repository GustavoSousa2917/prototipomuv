import { retiredKind, splitRetired, storedField } from './retiredRecords'
import { emitActivityChange } from './emitActivityChange'
import { currentTerms } from '../domain/freightAftercare'
import type { FreightAftercare } from '../domain/freightAftercare'
import { isCommercialFreightRequest, isFreightRequest, legacySnapshot, requestContent, upgradeFreightRequest } from '../domain/freightRequest'
import { assignmentAtConflict, canAssignFreight, isTerminalFreight, occupiesResources, retryableStatuses } from '../domain/freightRequest'
import { providerKey } from '../domain/providerReference'
import type { FreightAssignment, FreightExecutionEvent, FreightRequest } from '../domain/freightRequest'

export const legacyFreightRequestStorageKey = 'muv.freightRequests.v1'
export const freightRequestStorageKey = 'muv.freightRequests.v2'

export class InvalidFreightRequests extends Error {}
export class DivergentFreightRequests extends InvalidFreightRequests {}

const unique = (keys: string[]) => new Set(keys).size === keys.length

export function requestIdentities(row: FreightRequest) {
  return [row.id, row.operationId, row.initialEvent.id,
    ...(row.response ? [row.response.id, row.response.operationId, row.response.event.id] : []),
    ...(row.decision ? [row.decision.operationId, row.decision.event.id] : []),
    ...(row.freight ? [row.freight.id, row.freight.event.id] : []),
    ...(row.freight?.operational?.assignments.flatMap((item) => [item.id, item.operationId, item.event.id]) ?? []),
    ...(row.freight?.operational?.events?.flatMap((event) => [event.id, event.operationId]) ?? []),
    ...(row.freight?.aftercare?.agreements.flatMap(({ id, decision }) => decision ? [id, decision.id] : [id]) ?? []),
    ...[row.freight?.aftercare?.dispute, row.freight?.aftercare?.dispute?.response, row.freight?.aftercare?.dispute?.closure,
      row.freight?.aftercare?.review].flatMap((item) => item ? [item.id] : [])]
}

type AttemptLink = Pick<FreightRequest, 'id' | 'clientId' | 'needId' | 'status' | 'previousAttemptId'> & { provider: string }

function isRetiredRequest(row: unknown) {
  return retiredKind(storedField(row, 'recipient'))
}

function retiredAttempt(row: unknown): AttemptLink | null {
  const id = storedField(row, 'id')
  const clientId = storedField(row, 'clientId')
  const needId = storedField(row, 'needId')
  const previousAttemptId = storedField(row, 'previousAttemptId')
  const organizationId = storedField(storedField(row, 'recipient'), 'organizationId')
  if (typeof id !== 'string' || typeof clientId !== 'string' || typeof needId !== 'string'
    || typeof organizationId !== 'string' || (previousAttemptId !== undefined && typeof previousAttemptId !== 'string')) return null
  return { id, clientId, needId, previousAttemptId, provider: JSON.stringify(['retired', organizationId]),
    status: storedField(row, 'status') as FreightRequest['status'] }
}

function validChains(rows: AttemptLink[]) {
  const byId = new Map(rows.map((row) => [row.id, row]))
  const roots = new Map<string, string>()
  const successors = new Map<string, AttemptLink>()
  for (const row of rows) {
    const rootKey = row.needId
    if (!row.previousAttemptId) {
      if (roots.has(rootKey)) return false
      roots.set(rootKey, row.id)
      continue
    }
    const previous = byId.get(row.previousAttemptId)
    if (!previous || previous.clientId !== row.clientId || previous.needId !== row.needId
      || !retryableStatuses.has(previous.status) || successors.has(previous.id)
      || (previous.status !== 'closedByClient' && previous.provider === row.provider)) return false
    successors.set(previous.id, row)
  }
  const visited = new Set<string>()
  for (const id of roots.values()) {
    let current = byId.get(id)
    while (current) {
      if (visited.has(current.id)) return false
      visited.add(current.id)
      current = successors.get(current.id)
    }
  }
  return byId.size === rows.length && visited.size === rows.length
}

function uniqueCurrentAssignments(rows: FreightRequest[]) {
  const drivers = new Set<string>()
  const vehicles = new Set<string>()
  const activeDrivers = new Set<string>()
  const activeVehicles = new Set<string>()
  for (const row of rows) {
    if (!row.freight || isTerminalFreight(row.freight.status)) continue
    const item = row.freight.operational?.assignments.at(-1)
    if (!item) continue
    const driver = JSON.stringify([currentTerms(row).date, item.professionalId])
    const vehicle = JSON.stringify([currentTerms(row).date, item.vehicleId])
    if (drivers.has(driver) || vehicles.has(vehicle)) return false
    drivers.add(driver)
    vehicles.add(vehicle)
    if (occupiesResources(row.freight.status)) {
      if (activeDrivers.has(item.professionalId) || activeVehicles.has(item.vehicleId)) return false
      activeDrivers.add(item.professionalId)
      activeVehicles.add(item.vehicleId)
    }
  }
  return true
}

export function hasFreightConflict(rows: readonly FreightRequest[], freightId: string, date: string,
  pair: Pick<FreightAssignment, 'professionalId' | 'vehicleId'>) {
  return rows.some((row) => {
    const { freight } = row
    const current = freight?.operational?.assignments.at(-1)
    return freight && !isTerminalFreight(freight.status) && freight.id !== freightId && current && assignmentAtConflict({ ...pair, date }, { ...current, date: currentTerms(row).date })
  })
}

export function hasActiveFreightConflict(rows: readonly FreightRequest[], freightId: string,
  pair: Pick<FreightAssignment, 'professionalId' | 'vehicleId'>) {
  return rows.some((row) => {
    const { freight } = row
    const current = freight?.operational?.assignments.at(-1)
    return freight && freight.id !== freightId && occupiesResources(freight.status) && current
      && (current.professionalId === pair.professionalId || current.vehicleId === pair.vehicleId)
  })
}

function validate(rows: unknown, retired: unknown[] = []): FreightRequest[] {
  if (!Array.isArray(rows) || !rows.every(isCommercialFreightRequest)
    || !unique([...new Set(rows.map((row) => row.needId)), ...rows.flatMap(requestIdentities)])
    || !uniqueCurrentAssignments(rows)) {
    throw new InvalidFreightRequests('Solicitações inconsistentes.')
  }
  const attempts = rows.map((row) => ({ ...row, provider: providerKey(row.recipient) }))
  const historical = retired.map(retiredAttempt).filter((row) => row !== null)
  const activeNeeds = new Set(rows.map(({ needId }) => needId))
  if (!validChains([...attempts, ...historical.filter(({ needId }) => activeNeeds.has(needId))])) {
    throw new InvalidFreightRequests('Encadeamento de solicitações inconsistente.')
  }
  return rows
}

function parse(raw: string): unknown {
  try {
    return JSON.parse(raw)
  } catch {
    throw new InvalidFreightRequests('Solicitações ilegíveis.')
  }
}

function readLegacy(raw: string | null) {
  const data = raw === null ? [] : parse(raw)
  if (!Array.isArray(data)) throw new InvalidFreightRequests('Solicitações legadas inconsistentes.')
  const { active } = splitRetired(data, isRetiredRequest)
  if (!active.every(isFreightRequest)) {
    throw new InvalidFreightRequests('Solicitações legadas inconsistentes.')
  }
  return validate(active.map(upgradeFreightRequest))
}

function readCollection() {
  const current = localStorage.getItem(freightRequestStorageKey)
  const rawLegacy = localStorage.getItem(legacyFreightRequestStorageKey)
  if (current === null) {
    const rows = readLegacy(rawLegacy)
    return { rows, retired: [], legacyIds: rawLegacy === null ? null : rows.map(({ id }) => id) }
  }
  const data = parse(current)
  if (!data || typeof data !== 'object' || !('rows' in data) || !('legacyIds' in data)
    || !Array.isArray(data.rows) || Object.keys(data).length !== 2) throw new InvalidFreightRequests('Coleção comercial inválida.')
  const { active, retired } = splitRetired(data.rows, isRetiredRequest)
  const rows = validate(active, retired)
  const ids = data.legacyIds
  const snapshots = new Map(rows.map((row) => [row.id, legacySnapshot(row)]))
  const retiredIds = new Set(retired.map((row) => storedField(row, 'id')))
  if (ids !== null && (!Array.isArray(ids) || !ids.every((id) => typeof id === 'string' && (snapshots.has(id) || retiredIds.has(id))) || !unique(ids))) {
    throw new InvalidFreightRequests('Referências do legado inválidas.')
  }
  const expected = ids === null ? null : requestContent(ids.filter((id: string) => snapshots.has(id)).map((id: string) => snapshots.get(id)))
  let legacy
  try {
    legacy = rawLegacy === null ? null : requestContent(readLegacy(rawLegacy).map(legacySnapshot))
  } catch {
    throw new DivergentFreightRequests('A fonte legada foi alterada após a transição.')
  }
  if (legacy !== expected) throw new DivergentFreightRequests('A fonte legada foi alterada após a transição.')
  return { rows, retired, legacyIds: ids as string[] | null }
}

function saveCollection(current: ReturnType<typeof readCollection>, next: FreightRequest[]) {
  const rows = validate(next, current.retired)
  localStorage.setItem(freightRequestStorageKey, JSON.stringify({
    legacyIds: current.legacyIds,
    rows: [...rows, ...current.retired],
  }))
  emitActivityChange()
}

export const freightRequestRepository = {
  read() {
    return readCollection().rows
  },
  readAttempts() {
    const { rows, retired } = readCollection()
    const archived = retired.map(retiredAttempt).filter((row) => row !== null)
    return {
      rows,
      retiredPredecessors: new Set(archived.flatMap(({ previousAttemptId }) => previousAttemptId ? [previousAttemptId] : [])),
      retiredNeeds: new Set(archived.map(({ needId }) => needId)),
    }
  },
  // O único campo mutável aqui é o ramo operacional do frete.
  publishAssignment(previous: readonly FreightRequest[], freightId: string, assignment: FreightAssignment) {
    const current = readCollection()
    if (requestContent(current.rows) !== requestContent(previous)) {
      throw new InvalidFreightRequests('A coleção comercial mudou durante a operação.')
    }
    const row = current.rows.find((item) => item.freight?.id === freightId)
    if (!row?.freight || !canAssignFreight(row.freight.status)) {
      throw new InvalidFreightRequests('Frete indisponível para designação.')
    }
    const history = row.freight.operational
    const next: FreightRequest = { ...row, freight: {
      ...row.freight, status: row.freight.status === 'INTERROMPIDO' ? 'INTERROMPIDO' : 'PRONTO_INICIO',
      operational: { ...history, revision: (history?.revision ?? 0) + 1, assignments: [...(history?.assignments ?? []), assignment] },
    } }
    saveCollection(current, current.rows.map((item) => item.id === row.id ? next : item))
  },
  publishExecution(previous: readonly FreightRequest[], event: FreightExecutionEvent) {
    const current = readCollection()
    const original = current.rows.find(({ freight }) => freight?.id === event.freightId)
    if (!original?.freight || requestContent(current.rows) !== requestContent(previous)) {
      throw new InvalidFreightRequests('A coleção comercial mudou durante a operação.')
    }
    const history = original.freight.operational
    const next = { ...original, freight: { ...original.freight, status: event.to, operational: {
      revision: event.revision, assignments: history?.assignments ?? [], events: [...(history?.events ?? []), event],
    } } }
    saveCollection(current, current.rows.map((row) => row.id === original.id ? next : row))
  },
  publishAftercare(previous: readonly FreightRequest[], freightId: string, aftercare: FreightAftercare) {
    const current = readCollection()
    const original = current.rows.find(({ freight }) => freight?.id === freightId)
    if (!original?.freight || requestContent(current.rows) !== requestContent(previous)
      || aftercare.revision !== (original.freight.aftercare?.revision ?? 0) + 1) {
      throw new InvalidFreightRequests('O frete mudou durante a operação.')
    }
    const next = { ...original, freight: { ...original.freight, aftercare } }
    saveCollection(current, current.rows.map((row) => row.id === original.id ? next : row))
  },
  // Publicação dentro do lock compartilhado; uma única escrita para cada mutação.
  publish(previous: readonly FreightRequest[], request: FreightRequest) {
    const current = readCollection()
    if (requestContent(current.rows) !== requestContent(previous)) {
      throw new InvalidFreightRequests('A coleção comercial mudou durante a operação.')
    }
    const original = previous.find(({ id }) => id === request.id)
    if (original && (original.decision || request.revision !== original.revision + 1
      || request.previousAttemptId !== original.previousAttemptId
      || (request.decision
        ? requestContent(original.response) !== requestContent(request.response)
          || (original.status !== 'awaitingProviderResponse' && original.status !== 'awaitingClientDecision')
        : original.status !== 'awaitingProviderResponse' || original.response !== null)
      || requestContent(legacySnapshot(request)) !== requestContent(legacySnapshot(original)))) {
      throw new InvalidFreightRequests('A transição modificaria o histórico da solicitação.')
    }
    saveCollection(current, original ? previous.map((row) => row.id === request.id ? request : row) : [...previous, request])
  },
}
