import { civilDate, isCalendarDate } from '../domain/driverProfessional'
import { shortText } from '../domain/freightAftercare'
import { requestContent } from '../domain/freightRequest'
import { providerKey } from '../domain/providerReference'
import type { ProviderReference } from '../domain/providerReference'
import { freightRequestRepository } from '../repositories/freightRequestRepository'
import { lostPropertyRepository, validPhoto } from '../repositories/lostPropertyRepository'
import type { LostItem } from '../repositories/lostPropertyRepository'
import { vehicleRepository } from '../repositories/vehicleRepository'
import { withAuthMutation } from './authMutation'
import { resolveRequestScope } from './freightRequestQueries'
import { linkedFreightActor } from './operationalFreightQueries'

export type LostAudience = ProviderReference['kind'] | 'linkedDriver'
export type LostDraft = Pick<LostItem, 'date' | 'vehicleId' | 'freightId' | 'description' | 'notes' | 'photo'>

function actor(audience: LostAudience) {
  if (audience === 'linkedDriver') {
    const current = linkedFreightActor()
    return current.kind === 'ready' ? { id: current.userId, provider: current.link.organization, linkId: current.link.id } : null
  }
  const scope = resolveRequestScope(audience)
  return scope?.kind === 'provider' ? { id: scope.userId, provider: scope.provider, linkId: null } : null
}

type Actor = NonNullable<ReturnType<typeof actor>>
const sameProvider = (left: ProviderReference, right: ProviderReference) => providerKey(left) === providerKey(right)

function visible(item: LostItem, current: Actor) {
  return sameProvider(current.provider, item.provider)
    && (!current.linkId || (current.linkId === item.linkId && current.id === item.actorId))
}

function options(current: Actor) {
  return vehicleRepository.read().filter((vehicle) => sameProvider(vehicle.provider, current.provider))
    .map(({ id, brand, model, plate }) => ({ id, label: [brand, model, plate].join(' · ') }))
}

export function queryLostProperty(audience: LostAudience, id?: string) {
  try {
    const current = actor(audience)
    if (!current) return { kind: 'denied' } as const
    const data = lostPropertyRepository.read().filter((item) => visible(item, current) && (!id || item.id === id))
      .map(({ actorId, linkId, provider, returned, ...item }) => ({
        ...item, returned: returned && { recipient: returned.recipient, date: returned.date, at: returned.at,
          registeredBy: returned.actorId === current.id ? 'Você' : 'Responsável pelo prestador' }, canReturn: !current.linkId && !returned,
        registeredBy: actorId === current.id ? 'Você' : linkId ? 'Motorista vinculado' : provider.kind === 'autonomous' ? 'Prestador autônomo' : 'Responsável',
      }))
    return { kind: 'ready', data } as const
  } catch {
    return { kind: 'unavailable' } as const
  }
}

export function lostPropertyOptions(audience: LostAudience) {
  try {
    const current = actor(audience)
    if (!current) return null
    return options(current)
  } catch {
    return null
  }
}

async function mutate(audience: LostAudience, apply: (items: LostItem[], current: Actor) => LostItem[] | null) {
  try {
    const initiator = actor(audience)
    if (!initiator) return 'denied'
    return await withAuthMutation(async () => {
      const current = actor(audience)
      if (!current || requestContent(initiator) !== requestContent(current)) return 'denied'
      const items = lostPropertyRepository.read()
      const next = apply(items, current)
      if (!next) return 'invalid'
      lostPropertyRepository.write(next)
      return 'saved'
    })
  } catch {
    return 'unavailable'
  }
}

export function registerLostProperty(audience: LostAudience, draft: LostDraft) {
  const input = { ...draft, description: draft.description.trim(), notes: draft.notes.trim(), freightId: draft.freightId.trim() }
  return mutate(audience, (items, current) => {
    const now = new Date()
    if (!shortText(input.description, true) || !shortText(input.notes) || !isCalendarDate(input.date)
      || input.date > civilDate(now) || !validPhoto(input.photo)) return null
    const vehicle = options(current).find(({ id }) => id === input.vehicleId)
    if (!vehicle) return null
    if (input.freightId) {
      const row = freightRequestRepository.read().find(({ freight, recipient }) =>
        freight?.id === input.freightId && sameProvider(recipient, current.provider))
      const assignments = row?.freight?.operational?.assignments ?? []
      if (!assignments.some((item) => item.vehicleId === vehicle.id && (!current.linkId || item.linkId === current.linkId))) return null
    }
    const item = { ...input, vehicleLabel: vehicle.label, id: crypto.randomUUID(), at: now.toISOString(),
      actorId: current.id, provider: current.provider, linkId: current.linkId }
    return [item, ...items]
  })
}

export function returnLostProperty(audience: LostAudience, id: string, recipient: string, date: string) {
  const name = recipient.trim()
  return mutate(audience, (items, current) => {
    const now = new Date()
    const item = items.find((entry) => entry.id === id)
    if (current.linkId || !item || !visible(item, current) || item.returned || !shortText(name, true)
      || !isCalendarDate(date) || date < item.date || date > civilDate(now)) return null
    const returned = { id: crypto.randomUUID(), at: now.toISOString(), actorId: current.id, recipient: name, date }
    return items.map((entry) => entry.id === id ? { ...entry, returned } : entry)
  })
}
