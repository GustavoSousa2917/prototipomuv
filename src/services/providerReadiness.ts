import { providerKey } from '../domain/providerReference'
import { evaluateReadiness } from '../domain/providerReadiness'
import { accessAssignmentStorageKey } from '../repositories/accessAssignmentRepository'
import { autonomousProviderStorageKey, driverProfessionalStorageKey } from '../repositories/driverProfessionalRepository'
import { driverLinkStorageKey } from '../repositories/driverLinkRepository'
import { driverVerificationStorageKey } from '../repositories/driverVerificationRepository'
import { organizationStorageKey } from '../repositories/organizationRepository'
import { providerAuthorizationStorageKey } from '../repositories/providerAuthorizationRepository'
import { serviceRegionStorageKey } from '../repositories/serviceRegionRepository'
import { sessionStorageKey } from '../repositories/sessionRepository'
import { tariffStorageKey } from '../repositories/tariffRepository'
import { userStorageKey } from '../repositories/userRepository'
import { vehicleStorageKey } from '../repositories/vehicleRepository'
import { resolveActiveProvider } from './providerAccess'
import type { ActiveProvider } from './providerAccess'
import { collectReadiness, readProviderFacts } from './providerFacts'

export const readinessStorageKeys: ReadonlySet<string> = new Set([
  accessAssignmentStorageKey, autonomousProviderStorageKey, driverProfessionalStorageKey,
  driverLinkStorageKey, driverVerificationStorageKey, organizationStorageKey, providerAuthorizationStorageKey,
  serviceRegionStorageKey, sessionStorageKey, tariffStorageKey, userStorageKey, vehicleStorageKey,
])

export function readOwnReadiness(profile: ActiveProvider['provider']['kind'], userId: string, date: Date) {
  try {
    const scope = resolveActiveProvider()
    if (scope.kind !== 'ready') return scope
    if (scope.userId !== userId || scope.provider.kind !== profile) return { kind: 'denied' } as const
    const { facts, vehicles } = collectReadiness(scope, readProviderFacts())
    const current = resolveActiveProvider()
    if (current.kind !== 'ready' || current.userId !== userId || providerKey(current.provider) !== providerKey(scope.provider)) {
      return { kind: 'denied' } as const
    }
    return { kind: 'evaluated', label: current.label, evaluation: evaluateReadiness(facts, date, vehicles) } as const
  } catch {
    return { kind: 'readError' } as const
  }
}
