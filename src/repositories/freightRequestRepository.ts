import { isFreightRequest } from '../domain/freightRequest'
import type { FreightRequest } from '../domain/freightRequest'

export const freightRequestStorageKey = 'muv.freightRequests.v1'

function validate(value: unknown): FreightRequest[] {
  if (!Array.isArray(value) || !value.every(isFreightRequest)) throw new Error('Solicitações inconsistentes.')
  const unique = (keys: string[]) => new Set(keys).size === keys.length
  if (!unique(value.flatMap((row) => [row.id, row.operationId, row.initialEvent.id]))
    || !unique(value.map((row) => JSON.stringify([row.clientId, row.needId])))) {
    throw new Error('Identidades de solicitação ou tentativas conflitantes.')
  }
  return value
}

export const freightRequestRepository = {
  read() {
    const raw = localStorage.getItem(freightRequestStorageKey)
    return raw === null ? [] : validate(JSON.parse(raw))
  },
  // O serviço chama esta operação apenas dentro do lock compartilhado.
  publish(previous: readonly FreightRequest[], request: FreightRequest) {
    const next = validate([...previous, request])
    localStorage.setItem(freightRequestStorageKey, JSON.stringify(next))
  },
}
