export const notificationReadsStorageKey = 'muv.notificationReads.v1'
export const notificationReadsChanged = 'muv:notification-reads'

function read() {
  const value: unknown = JSON.parse(localStorage.getItem(notificationReadsStorageKey) ?? '[]')
  if (!Array.isArray(value) || !value.every((entry) => Array.isArray(entry) && entry.length === 2
    && typeof entry[0] === 'string' && Array.isArray(entry[1])
    && entry[1].every((id: unknown) => typeof id === 'string'))) {
    throw new Error('Leituras de notificações inconsistentes.')
  }
  return new Map<string, string[]>(value)
}

export const notificationReadsRepository = {
  forContext(key: string) {
    return new Set(read().get(key))
  },
  mark(key: string, ids: readonly string[]) {
    if (!ids.length) return
    const entries = read()
    const previous = entries.get(key) ?? []
    const next = [...new Set([...previous, ...ids])]
    if (next.length === previous.length) return
    entries.set(key, next)
    localStorage.setItem(notificationReadsStorageKey, JSON.stringify([...entries]))
    window.dispatchEvent(new Event(notificationReadsChanged))
  },
}
