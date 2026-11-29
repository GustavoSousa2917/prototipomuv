import { isTerminalFreight, occupiesResources } from '../domain/freightRequest'
import { providerKey } from '../domain/providerReference'
import type { ProviderReference } from '../domain/providerReference'
import { freightRequestRepository } from '../repositories/freightRequestRepository'

export type DesignationImpact = 'none' | 'assigned' | 'active' | 'unknown'

export function designationImpact(provider: ProviderReference, resource: 'vehicleId' | 'linkId', id: string): DesignationImpact {
  try {
    let impact: DesignationImpact = 'none'
    for (const { freight } of freightRequestRepository.read()) {
      if (!freight || isTerminalFreight(freight.status)) continue
      const assignment = freight.operational?.assignments.at(-1)
      if (!assignment || providerKey(assignment.recipient) !== providerKey(provider) || assignment[resource] !== id) continue
      if (occupiesResources(freight.status)) return 'active'
      impact = 'assigned'
    }
    return impact
  } catch {
    return 'unknown'
  }
}
