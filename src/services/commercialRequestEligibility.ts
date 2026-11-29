import { isCnhCurrent } from '../domain/driverProfessional'
import { evaluateSpecificFreight } from '../domain/freightNeed'
import { resolveContexts } from '../domain/accountAccess'
import type { FreightRequest } from '../domain/freightRequest'
import { autonomousProviderRepository } from '../repositories/autonomousProviderRepository'
import { organizationRepository } from '../repositories/organizationRepository'
import { readAccountNames } from '../repositories/userRepository'
import { readAccessAssignments } from '../repositories/accessAssignmentRepository'
import { selfContracting } from './freightRequests'
import { collectReadiness, readProviderFacts } from './providerFacts'
import type { ReadinessScope } from './providerFacts'

export function revalidateCommercialRequest(row: FreightRequest, scope: ReadinessScope, date: Date) {
  if (selfContracting(row.clientId, row.recipient)) return 'selfContracting'
  if (!isCnhCurrent(row.need.date, date)) return 'ineligible'
  const { facts, vehicles, regions } = collectReadiness(scope, readProviderFacts(false))
  const category = evaluateSpecificFreight(row.need, {
    originMunicipality: row.origin.municipalityCode, destinationMunicipality: row.destination.municipalityCode,
  }, facts, regions, vehicles, date, false).find(({ type }) => type === row.category)
  if (category?.state === 'satisfied') return 'eligible'
  return category?.state === 'inconclusive' ? 'unavailable' : 'ineligible'
}

export function currentRecipientScope({ recipient }: FreightRequest): ReadinessScope | null {
  let identity: Pick<ReadinessScope, 'userId' | 'intendedModalities'> | undefined
  if (recipient.kind === 'autonomous') {
    identity = autonomousProviderRepository.findById(recipient.providerId)
  } else {
    const { organizations, responsibilities } = organizationRepository.read()
    const organization = organizations.find((row) => row.id === recipient.organizationId && row.kind === recipient.kind)
    const responsible = responsibilities.find((row) => row.organizationId === recipient.organizationId)
    if (organization && responsible) {
      identity = { userId: responsible.userId, intendedModalities: organization.intendedModalities }
    }
  }
  if (!identity || !readAccountNames().has(identity.userId)) return null
  const assignments = readAccessAssignments()
  if (!Array.isArray(assignments)) throw new Error('Atribuições indisponíveis.')
  if (!resolveContexts(identity.userId, assignments).some(({ kind }) => kind === 'client')) return null
  return { provider: recipient, userId: identity.userId, intendedModalities: identity.intendedModalities }
}
