import { useSyncExternalStore } from 'react'

export type Preferences = { text: 100 | 125 | 150; contrast: boolean; motion: boolean }

export const defaultPreferences: Preferences = { text: 100, contrast: false, motion: false }
const key = 'muv.accessibility.v1'
const change = 'muv:accessibility'
let current = ''

function read() {
  try { return localStorage.getItem(key) ?? '' } catch { return '' }
}

function subscribe(notify: () => void) {
  function synchronize(event: StorageEvent) {
    if (event.storageArea === localStorage && (event.key === key || event.key === null)) {
      current = read()
      notify()
    }
  }
  window.addEventListener('storage', synchronize)
  window.addEventListener(change, notify)
  return () => {
    window.removeEventListener('storage', synchronize)
    window.removeEventListener(change, notify)
  }
}

export function useAccessibility(): Preferences {
  const snapshot = useSyncExternalStore(subscribe, () => current || read())
  try {
    const value = JSON.parse(snapshot)
    return {
      text: value.text === 125 || value.text === 150 ? value.text : 100,
      contrast: value.contrast === true,
      motion: value.motion === true,
    }
  } catch { return defaultPreferences }
}

export function saveAccessibility(value: Preferences) {
  current = JSON.stringify(value)
  let persisted = true
  try { localStorage.setItem(key, current) } catch { persisted = false }
  window.dispatchEvent(new Event(change))
  return persisted
}
