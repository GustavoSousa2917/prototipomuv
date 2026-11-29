import fixture from './showcase-fixtures.json'
import { civilDate } from '../domain/driverProfessional'
import { provisionDemoAccounts } from '../services/demoAccounts'
import { withAuthMutation } from '../services/authMutation'
import { activityChanged } from '../repositories/emitActivityChange'
import { freightRequestStorageKey, legacyFreightRequestStorageKey } from '../repositories/freightRequestRepository'
import { autonomousProviderStorageKey } from '../repositories/driverProfessionalRepository'

const marker = 'muv.showcase.scenarios.v1'
const anchor = Date.UTC(2030, 5, 14)
const dayMs = 86_400_000

export const showcaseManifest = fixture.manifest
export type ShowcaseRole = keyof typeof showcaseManifest.actors

function shiftDates(value: unknown, shift: number): unknown {
  if (typeof value === 'string' && /^2030-06-\d\d(?:T\d\d:\d\d:\d\d\.\d{3}Z)?$/.test(value)) {
    return new Date(Date.parse(value) + shift).toISOString().slice(0, value.length)
  }
  if (Array.isArray(value)) return value.map((item) => shiftDates(item, shift))
  if (value !== null && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, shiftDates(item, shift)]))
  }
  return value
}

function hasExistingData() {
  return [legacyFreightRequestStorageKey, autonomousProviderStorageKey, ...Object.keys(fixture.stores)]
    .some((key) => localStorage.getItem(key) !== null)
}

export async function prepareShowcase(mode: 'full' | 'journey' = 'full') {
  if (!import.meta.env.DEV) return 'unavailable'
  try {
    if (localStorage.getItem(marker)) return 'preserved'
    if (hasExistingData()) return 'conflict'
    const accounts = await provisionDemoAccounts()
    if (accounts.some(({ status }) => status === 'failed' || status === 'conflict')) return 'accounts'
    return await withAuthMutation(async () => {
      if (localStorage.getItem(marker)) return 'preserved'
      if (hasExistingData()) return 'conflict'
      const shift = Date.parse(civilDate(new Date())) - 2 * dayMs - anchor
      const written: string[] = []
      try {
        for (const [key, value] of Object.entries(fixture.stores)) {
          if (mode === 'journey' && key === freightRequestStorageKey) continue
          localStorage.setItem(key, JSON.stringify(shiftDates(value, shift)))
          written.push(key)
        }
        localStorage.setItem(marker, mode === 'full' ? 'ready' : 'journey')
      } catch (error) {
        for (const key of written) localStorage.removeItem(key)
        throw error
      }
      window.dispatchEvent(new Event(activityChanged))
      return 'ready'
    })
  } catch {
    return 'unavailable'
  }
}

export function showcasePrepared() {
  try {
    const state = localStorage.getItem(marker)
    return state === 'ready' || state === 'journey' ? state : null
  } catch {
    return null
  }
}
