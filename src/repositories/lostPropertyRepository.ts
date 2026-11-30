import { splitRetiredStore, writeWithRetired } from './retiredRecords'
import { isCalendarDate } from '../domain/driverProfessional'
import { isAuthored, shortText } from '../domain/freightAftercare'
import type { Authored } from '../domain/freightAftercare'
import { isProviderReference } from '../domain/providerReference'
import type { ProviderReference } from '../domain/providerReference'

export type LostItem = Authored & {
  provider: ProviderReference
  vehicleId: string
  vehicleLabel: string
  freightId: string
  linkId: string | null
  date: string
  description: string
  notes: string
  photo: string
  returned?: Authored & { recipient: string; date: string }
}

export const lostPropertyStorageKey = 'muv.lostProperty.v1'
export const photoMaxBytes = 500_000

export function validPhoto(value: unknown): value is string {
  if (typeof value !== 'string' || value.length > Math.ceil(photoMaxBytes / 3) * 4 + 24) return false
  const match = /^data:image\/(png|jpeg|webp);base64,([A-Za-z0-9+/]+={0,2})$/.exec(value)
  if (!match) return false
  try {
    const bytes = atob(match[2])
    return bytes.length <= photoMaxBytes && (match[1] === 'png' ? bytes.startsWith('\x89PNG\r\n\x1a\n')
      : match[1] === 'jpeg' ? bytes.startsWith('\xff\xd8\xff')
        : bytes.startsWith('RIFF') && bytes.slice(8, 12) === 'WEBP')
  } catch {
    return false
  }
}

function validItem(value: unknown): value is LostItem {
  if (!isAuthored(value)) return false
  const item = value as LostItem
  return isProviderReference(item.provider) && shortText(item.vehicleId, true) && shortText(item.vehicleLabel, true)
    && shortText(item.freightId) && (item.linkId === null || shortText(item.linkId, true))
    && isCalendarDate(item.date) && shortText(item.description, true) && shortText(item.notes) && validPhoto(item.photo)
    && (!item.returned || (isAuthored(item.returned) && shortText(item.returned.recipient, true)
      && isCalendarDate(item.returned.date) && item.returned.date >= item.date && item.returned.at >= item.at))
}

export const lostPropertyRepository = {
  read(): LostItem[] {
    const { active: items } = splitRetiredStore(lostPropertyStorageKey, 'provider')
    if (!Array.isArray(items) || !items.every(validItem) || new Set(items.map(({ id }) => id)).size !== items.length) {
      throw new Error('Registros de achados e perdidos inconsistentes.')
    }
    return items
  },
  write(items: LostItem[]) {
    if (!items.every(validItem)) throw new Error('Registro de objeto inválido.')
    writeWithRetired(lostPropertyStorageKey, 'provider', items)
  },
}
