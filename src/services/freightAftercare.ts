import { civilDate } from '../domain/driverProfessional'
import { allowsAgreement, currentTerms, pendingAgreement, preStart, ratingStats, shortText, validTerms } from '../domain/freightAftercare'
import type { FreightAftercare, Terms } from '../domain/freightAftercare'
import { isRequestIdentity, requestContent } from '../domain/freightRequest'
import type { FreightRequest } from '../domain/freightRequest'
import { providerKey } from '../domain/providerReference'
import { autonomousProviderRepository } from '../repositories/autonomousProviderRepository'
import { organizationRepository } from '../repositories/organizationRepository'
import { freightRequestRepository } from '../repositories/freightRequestRepository'
import { evaluateAssignment } from './assignmentEvaluation'
import { activeAuthorizationAdministrator } from './authorizationAdministration'
import { withAuthMutation } from './authMutation'
import { resolveRequestScope } from './freightRequestQueries'
import type { RequestAudience } from './freightRequestQueries'

type Audience = RequestAudience | 'admin'
type Action =
  | { kind: 'propose'; terms: Terms; text: string }
  | { kind: 'accept' | 'reject' | 'withdraw'; proposalId: string }
  | { kind: 'open' | 'respond' | 'close'; text: string }
  | { kind: 'review'; score: number; text: string }
type Operation = { revision: number; operationalRevision: number; action: Action }

function actor(audience: Audience) {
  if (audience === 'admin') {
    const admin = activeAuthorizationAdministrator()
    return admin && { id: admin.id, role: 'admin' as const }
  }
  const scope = resolveRequestScope(audience)
  if (!scope) return null
  return scope.kind === 'client' ? { id: scope.id, role: 'client' as const }
    : { id: scope.userId, role: 'provider' as const, scope }
}

function owns(row: FreightRequest, current: NonNullable<ReturnType<typeof actor>>) {
  if (current.role === 'admin') return Boolean(row.freight?.aftercare?.dispute)
  if (current.role === 'client') return row.clientId === current.id
  return providerKey(row.recipient) === providerKey(current.scope.provider)
    && (row.recipient.kind !== 'autonomous' || row.freight?.autonomousResponsibleId === current.id)
}

function disputeView(row: FreightRequest) {
  const dispute = row.freight?.aftercare?.dispute
  if (!dispute) return undefined
  return {
    status: dispute.closure ? 'Encerrada' : dispute.response ? 'Respondida' : 'Aberta',
    reason: dispute.reason, at: dispute.at, response: dispute.response?.text,
    closedBy: dispute.closure?.by, closureReason: dispute.closure?.reason,
  }
}

export function queryAftercare(audience: Audience, id?: string) {
  try {
    const current = actor(audience)
    if (!current) return { kind: 'denied' } as const
    const rows = freightRequestRepository.read()
    const ratings = current.role === 'admin' ? null : ratingStats(rows)
    const data = rows.flatMap((row) => {
      const freight = row.freight
      if (!freight || (id && freight.id !== id) || !owns(row, current)) return []
      const aftercare = freight.aftercare
      const pending = pendingAgreement(row)
      const dispute = disputeView(row)
      return [{
        id: freight.id, revision: aftercare?.revision ?? 0, operationalRevision: freight.operational?.revision ?? 0,
        dispute, client: row.clientName, provider: row.recipientName,
        original: current.role !== 'admin' ? { date: row.need.date, time: row.need.time, cents: freight.cents } : undefined,
        terms: current.role !== 'admin' ? currentTerms(row) : undefined,
        rating: ratings?.get(providerKey(row.recipient)),
        review: current.role !== 'admin' && aftercare?.review ? { score: aftercare.review.score, comment: aftercare.review.comment } : undefined,
        agreements: current.role !== 'admin' ? (aftercare?.agreements ?? []).map(({ id, at, reason, terms, decision }) =>
          ({ id, at, reason, terms, status: decision?.kind ?? (pending?.id === id ? 'pending' as const : 'terminal' as const),
            resolvedAt: decision?.at ?? (pending?.id !== id ? freight.operational?.events?.at(-1)?.at : undefined) })) : [],
        pending: current.role !== 'admin' && pending ? { id: pending.id, terms: pending.terms } : undefined,
        canPropose: current.role === 'provider' && allowsAgreement(freight.status) && !pending,
        canReschedule: preStart(freight.status),
        canOpen: current.role === 'client' && freight.status === 'CONCLUIDO' && !dispute,
        canRespond: current.role === 'provider' && dispute?.status === 'Aberta',
        canClose: current.role !== 'provider' && !!dispute && dispute.status !== 'Encerrada',
        canReview: current.role === 'client' && freight.status === 'CONCLUIDO' && !aftercare?.review,
      }]
    }).sort((a, b) => (b.dispute?.at ?? '').localeCompare(a.dispute?.at ?? ''))
    return { kind: 'ready', data } as const
  } catch {
    return { kind: 'unavailable' } as const
  }
}

function eligibleTerms(terms: Terms, previous: Terms, beforeStart: boolean, now: Date) {
  return validTerms(terms) && requestContent(terms) !== requestContent(previous)
    && ((terms.date === previous.date && terms.time === previous.time) || beforeStart)
    && (terms.date === previous.date || terms.date >= civilDate(now))
}

export async function updateAftercare(audience: Audience, freightId: string, operation: Operation) {
  try {
    if (!isRequestIdentity(freightId)) return 'invalid'
    const input = structuredClone(operation)
    const initiator = actor(audience)
    if (!initiator) return 'denied'
    return await withAuthMutation(async () => {
      const current = actor(audience)
      if (!current || requestContent(current) !== requestContent(initiator)) return 'denied'
      const rows = freightRequestRepository.read()
      const row = rows.find((item) => item.freight?.id === freightId)
      const freight = row?.freight
      if (!row || !freight || !owns(row, current)) return 'denied'
      const existing = freight.aftercare ?? { revision: 0, agreements: [] }
      const operationalRevision = freight.operational?.revision ?? 0
      if (input.revision !== existing.revision || input.operationalRevision !== operationalRevision) return 'stale'
      const next: FreightAftercare = { ...existing, revision: existing.revision + 1 }
      const now = new Date()
      const event = { id: crypto.randomUUID(), actorId: current.id, at: now.toISOString() }
      const action = input.action
      const text = 'text' in action && typeof action.text === 'string' ? action.text.trim() : ''
      if (!shortText(text, action.kind === 'propose' || action.kind === 'open' || action.kind === 'respond'
        || (action.kind === 'close' && current.role === 'admin'))) return 'invalid'
      const pending = pendingAgreement(row)
      const terms = currentTerms(row)
      switch (action.kind) {
        case 'propose':
          if (current.role !== 'provider' || !allowsAgreement(freight.status) || pending) return 'denied'
          if (!eligibleTerms(action.terms, terms, preStart(freight.status), now)) return 'invalid'
          next.agreements = [...existing.agreements, { ...event, revision: operationalRevision, terms: action.terms, reason: text }]
          break
        case 'accept':
        case 'reject':
        case 'withdraw': {
          if (!pending || pending.id !== action.proposalId || current.role !== (action.kind === 'withdraw' ? 'provider' : 'client')) return 'denied'
          if (action.kind === 'accept') {
            if (!eligibleTerms(pending.terms, terms, preStart(freight.status), now)) return 'invalid'
            const pair = freight.operational?.assignments.at(-1)
            if (pair && pending.terms.date !== terms.date) {
              const provider = row.recipient
              const registration = provider.kind === 'autonomous' ? autonomousProviderRepository.findById(provider.providerId) : null
              const organization = provider.kind !== 'autonomous' ? organizationRepository.findById(provider.organizationId) : null
              const owner = provider.kind === 'autonomous' && registration?.userId === freight.autonomousResponsibleId
                ? registration : organization?.kind === provider.kind ? organization : null
              const scope = owner && { provider, userId: registration?.userId ?? current.id, label: row.recipientName,
                intendedModalities: owner.intendedModalities }
              if (!scope || evaluateAssignment({ row, rows, freight, scope }, pair, now, undefined, 'planned', pending.terms).kind !== 'eligible') return 'conflict'
            }
          }
          const kind = action.kind === 'accept' ? 'accepted' : action.kind === 'reject' ? 'rejected' : 'withdrawn'
          next.agreements = [...existing.agreements.slice(0, -1), { ...pending, decision: { ...event, kind, revision: operationalRevision } }]
          break
        }
        case 'open':
          if (current.role !== 'client' || freight.status !== 'CONCLUIDO' || existing.dispute) return 'denied'
          next.dispute = { ...event, reason: text }
          break
        case 'respond':
          if (current.role !== 'provider' || !existing.dispute || existing.dispute.response || existing.dispute.closure) return 'denied'
          next.dispute = { ...existing.dispute, response: { ...event, text } }
          break
        case 'close':
          if (current.role === 'provider' || !existing.dispute || existing.dispute.closure) return 'denied'
          next.dispute = { ...existing.dispute, closure: { ...event, by: current.role, reason: text } }
          break
        case 'review':
          if (current.role !== 'client' || freight.status !== 'CONCLUIDO' || existing.review) return 'denied'
          if (!Number.isInteger(action.score) || action.score < 1 || action.score > 5) return 'invalid'
          next.review = { ...event, score: action.score, comment: text }
          break
        default:
          return 'invalid'
      }
      freightRequestRepository.publishAftercare(rows, freightId, next)
      return 'saved'
    })
  } catch {
    return 'unavailable'
  }
}
