import { isCommercialFreightRequest, isFreightRequest, legacySnapshot, requestContent, upgradeFreightRequest } from '../domain/freightRequest'
import type { FreightRequest } from '../domain/freightRequest'

export const legacyFreightRequestStorageKey = 'muv.freightRequests.v1'
export const freightRequestStorageKey = 'muv.freightRequests.v2'

export class InvalidFreightRequests extends Error {}
export class DivergentFreightRequests extends InvalidFreightRequests {}

const unique = (keys: string[]) => new Set(keys).size === keys.length

function validate(rows: unknown): FreightRequest[] {
  if (!Array.isArray(rows) || !rows.every(isCommercialFreightRequest)
    || !unique(rows.flatMap((row) => [row.id, row.operationId, row.initialEvent.id,
      ...(row.response ? [row.response.id, row.response.operationId, row.response.event.id] : [])]))
    || !unique(rows.map((row) => JSON.stringify([row.clientId, row.needId])))) {
    throw new InvalidFreightRequests('Solicitações inconsistentes.')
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
  if (!Array.isArray(data) || !data.every(isFreightRequest)) {
    throw new InvalidFreightRequests('Solicitações legadas inconsistentes.')
  }
  return validate(data.map(upgradeFreightRequest))
}

function readCollection() {
  const current = localStorage.getItem(freightRequestStorageKey)
  const rawLegacy = localStorage.getItem(legacyFreightRequestStorageKey)
  if (current === null) {
    const rows = readLegacy(rawLegacy)
    return { rows, legacyIds: rawLegacy === null ? null : rows.map(({ id }) => id) }
  }
  const data = parse(current)
  if (!data || typeof data !== 'object' || !('rows' in data) || !('legacyIds' in data)
    || Object.keys(data).length !== 2) throw new InvalidFreightRequests('Coleção comercial inválida.')
  const rows = validate(data.rows)
  const ids = data.legacyIds
  const snapshots = new Map(rows.map((row) => [row.id, legacySnapshot(row)]))
  if (ids !== null && (!Array.isArray(ids) || !ids.every((id) => typeof id === 'string' && snapshots.has(id)) || !unique(ids))) {
    throw new InvalidFreightRequests('Referências do legado inválidas.')
  }
  const expected = ids === null ? null : requestContent(ids.map((id: string) => snapshots.get(id)))
  let legacy
  try {
    legacy = rawLegacy === null ? null : requestContent(readLegacy(rawLegacy).map(legacySnapshot))
  } catch {
    throw new DivergentFreightRequests('A fonte legada foi alterada após a transição.')
  }
  if (legacy !== expected) throw new DivergentFreightRequests('A fonte legada foi alterada após a transição.')
  return { rows, legacyIds: ids as string[] | null }
}

export const freightRequestRepository = {
  read() {
    return readCollection().rows
  },
  // Publicação dentro do lock compartilhado; uma única escrita para cada mutação.
  publish(previous: readonly FreightRequest[], request: FreightRequest) {
    const current = readCollection()
    if (requestContent(current.rows) !== requestContent(previous)) {
      throw new InvalidFreightRequests('A coleção comercial mudou durante a operação.')
    }
    const original = previous.find(({ id }) => id === request.id)
    if (original && (original.response !== null || request.revision !== original.revision + 1
      || requestContent(legacySnapshot(request)) !== requestContent(legacySnapshot(original)))) {
      throw new InvalidFreightRequests('A transição modificaria o histórico da solicitação.')
    }
    const rows = validate(original ? previous.map((row) => row.id === request.id ? request : row) : [...previous, request])
    localStorage.setItem(freightRequestStorageKey, JSON.stringify({ legacyIds: current.legacyIds, rows }))
  },
}
