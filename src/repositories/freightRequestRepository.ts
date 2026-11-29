import { isFreightRequest } from '../domain/freightRequest'
import type { FreightRequest } from '../domain/freightRequest'

export const freightRequestStorageKey = 'muv.freightRequests.v1'

export class InvalidFreightRequests extends Error {}

function validate(value: unknown): FreightRequest[] {
  if (!Array.isArray(value) || !value.every(isFreightRequest)) throw new InvalidFreightRequests('Solicitações inconsistentes.')
  const unique = (keys: string[]) => new Set(keys).size === keys.length
  if (!unique(value.flatMap((row) => [row.id, row.operationId, row.initialEvent.id]))
    || !unique(value.map((row) => JSON.stringify([row.clientId, row.needId])))) {
    throw new InvalidFreightRequests('Identidades de solicitação ou tentativas conflitantes.')
  }
  return value
}

export const freightRequestRepository = {
  read() {
    const raw = localStorage.getItem(freightRequestStorageKey)
    if (raw === null) return []
    let data: unknown
    try {
      data = JSON.parse(raw)
    } catch {
      throw new InvalidFreightRequests('Solicitações ilegíveis.')
    }
    return validate(data)
  },
  // O serviço chama esta operação apenas dentro do lock compartilhado.
  publish(previous: readonly FreightRequest[], request: FreightRequest) {
    const next = validate([...previous, request])
    localStorage.setItem(freightRequestStorageKey, JSON.stringify(next))
  },
}
