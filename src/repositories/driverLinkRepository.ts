import { retiredKind, splitRetired, storedField } from './retiredRecords'
import { emitActivityChange } from './emitActivityChange'
import { isDriverLinkStore } from '../domain/driverLink'
import type { DriverLinkStore } from '../domain/driverLink'

export const driverLinkStorageKey = 'muv.driverLinks.v1'

function validate(value: unknown): DriverLinkStore {
  if (!isDriverLinkStore(value)) throw new Error('Registros de convites e vínculos inconsistentes.')
  return value
}

function readCollections() {
  const stored: unknown = JSON.parse(localStorage.getItem(driverLinkStorageKey) ?? '{"invitations":[],"links":[]}')
  if (!stored || typeof stored !== 'object' || Object.keys(stored).length !== 2) {
    throw new Error('Registros de convites e vínculos inconsistentes.')
  }
  const isRetired = (row: unknown) => retiredKind(storedField(row, 'organization'))
  const invitations = splitRetired(storedField(stored, 'invitations'), isRetired)
  const links = splitRetired(storedField(stored, 'links'), isRetired)
  return { invitations, links }
}

export const driverLinkRepository = {
  retiredLinkIds() {
    return new Set(readCollections().links.retired.map((row) => storedField(row, 'id')))
  },
  read() {
    const { invitations, links } = readCollections()
    return validate({ invitations: invitations.active, links: links.active })
  },
  // As operações chamadoras releem e gravam a coleção na mesma seção serializada.
  write(store: DriverLinkStore) {
    validate(store)
    const { invitations, links } = readCollections()
    localStorage.setItem(driverLinkStorageKey, JSON.stringify({
      invitations: [...store.invitations, ...invitations.retired],
      links: [...store.links, ...links.retired],
    }))
    emitActivityChange()
  },
}
