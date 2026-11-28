import { useEffect } from 'react'
import { activeContextRepository } from '../../repositories/activeContextRepository'
import { readinessStorageKeys } from '../../services/providerReadiness'

function civilDay(date: Date) {
  return date.toDateString()
}

const unreadable = Symbol('unreadable')

function currentValues() {
  const read = (value: () => string | null | undefined) => {
    try {
      return value()
    } catch {
      return unreadable
    }
  }
  return [
    read(() => JSON.stringify(activeContextRepository.read())),
    ...[...readinessStorageKeys].map((key) => read(() => localStorage.getItem(key))),
  ]
}

export function captureSearchSources() {
  const values = currentValues()
  return () => currentValues().every((value, index) => value === values[index])
}

export function useSearchFreshness(
  evaluatedAt: Date | undefined,
  sourcesMatch: (() => boolean) | undefined,
  invalidate: (dateChanged: boolean) => void,
) {
  useEffect(() => {
    if (!evaluatedAt || !sourcesMatch) return
    const searchDay = civilDay(evaluatedAt)
    const match = sourcesMatch
    let timer: number
    function inspect() {
      window.clearTimeout(timer)
      const now = new Date()
      const dateChanged = civilDay(now) !== searchDay
      try {
        if (dateChanged || !match()) invalidate(dateChanged)
      } catch {
        invalidate(dateChanged)
      }
      const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1)
      timer = window.setTimeout(inspect, Math.max(1, tomorrow.getTime() - now.getTime()))
    }
    function storageChanged(event: StorageEvent) {
      if (event.key === null || readinessStorageKeys.has(event.key)) inspect()
    }
    function visible() {
      if (document.visibilityState === 'visible') inspect()
    }
    inspect()
    window.addEventListener('storage', storageChanged)
    window.addEventListener('focus', inspect)
    window.addEventListener('pageshow', inspect)
    document.addEventListener('visibilitychange', visible)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('storage', storageChanged)
      window.removeEventListener('focus', inspect)
      window.removeEventListener('pageshow', inspect)
      document.removeEventListener('visibilitychange', visible)
    }
  }, [evaluatedAt, sourcesMatch, invalidate])
}
