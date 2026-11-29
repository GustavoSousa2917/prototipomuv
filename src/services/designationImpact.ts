import type { FreightAssignment } from '../domain/freightRequest'
import { providerKey } from '../domain/providerReference'
import type { ProviderReference } from '../domain/providerReference'
import { freightRequestRepository } from '../repositories/freightRequestRepository'

export type DesignationImpact = 'none' | 'assigned' | 'unknown'

export function designationImpact(provider: ProviderReference, resource: 'vehicleId' | 'linkId', id: string): DesignationImpact {
  try {
    return freightRequestRepository.read().some(({ freight }) => {
      const assignment: FreightAssignment | undefined = freight?.operational?.assignments.at(-1)
      return assignment && providerKey(assignment.recipient) === providerKey(provider) && assignment[resource] === id
    }) ? 'assigned' : 'none'
  } catch {
    return 'unknown'
  }
}
