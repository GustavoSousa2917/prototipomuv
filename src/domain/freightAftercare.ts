import { providerKey } from './providerReference'
import { isCalendarDate } from './driverProfessional'
import type { FreightRequest, FreightStatus } from './freightRequest'

export type Terms = { date: string; time: string; cents: number }
export type Authored = { id: string; actorId: string; at: string }
export type Agreement = Authored & {
  revision: number
  terms: Terms
  reason: string
  decision?: Authored & { kind: 'accepted' | 'rejected' | 'withdrawn'; revision: number }
}
export type Dispute = Authored & {
  reason: string
  response?: Authored & { text: string }
  closure?: Authored & { by: 'client' | 'admin'; reason: string }
}
export type Review = Authored & { score: number; comment: string }
export type FreightAftercare = { revision: number; agreements: Agreement[]; dispute?: Dispute; review?: Review }

export const preStart = (status: FreightStatus) => status === 'AGUARDANDO_DESIGNACAO' || status === 'PRONTO_INICIO'
export const allowsAgreement = (status: FreightStatus) => preStart(status) || status === 'INTERROMPIDO'

export function termsAt(original: Terms, agreements: readonly Agreement[], operationalRevision = Infinity) {
  return agreements.reduce((terms, agreement) => agreement.decision?.kind === 'accepted'
    && agreement.decision.revision < operationalRevision ? agreement.terms : terms, original)
}

export function currentTerms(row: FreightRequest) {
  return termsAt({ date: row.need.date, time: row.need.time, cents: row.freight?.cents ?? row.estimate.cents },
    row.freight?.aftercare?.agreements ?? [])
}

export function pendingAgreement(row: FreightRequest) {
  const latest = row.freight?.aftercare?.agreements.at(-1)
  const status = row.freight?.status
  return latest && !latest.decision && status && allowsAgreement(status) ? latest : undefined
}

export function validTime(value: unknown): value is string {
  return typeof value === 'string' && (value === '' || /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(value))
}

export function validTerms(value: unknown): value is Terms {
  if (!value || typeof value !== 'object' || Object.keys(value).length !== 3) return false
  const row = value as Terms
  return isCalendarDate(row.date) && validTime(row.time) && Number.isSafeInteger(row.cents) && row.cents > 0
}

export function shortText(value: unknown, required = false): value is string {
  return typeof value === 'string' && value === value.trim() && value.length <= 500 && (!required || value.length > 0)
}

export function isAuthored(value: unknown): value is Authored {
  if (!value || typeof value !== 'object') return false
  const row = value as Authored
  return typeof row.id === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(row.id)
    && typeof row.actorId === 'string' && row.actorId.trim().length > 0
    && typeof row.at === 'string' && Number.isFinite(Date.parse(row.at)) && new Date(row.at).toISOString() === row.at
}

export function validAftercare(value: unknown, status: string, clientId: string, maxRevision: number) {
  if (!value || typeof value !== 'object') return false
  const row = value as FreightAftercare
  const revision = (number: number) => Number.isSafeInteger(number) && number >= 0 && number <= maxRevision
  if (!Array.isArray(row.agreements) || row.agreements.length > row.revision) return false
  if (!row.agreements.every((item, index) => {
    if (!isAuthored(item) || !validTerms(item.terms) || !shortText(item.reason, true)
      || !revision(item.revision) || item.actorId === clientId) return false
    const previous = row.agreements[index - 1]?.decision
    if (index && (!previous || previous.at > item.at || previous.revision > item.revision)) return false
    if (!item.decision) return index === row.agreements.length - 1
    const decision = item.decision
    return isAuthored(decision) && ['accepted', 'rejected', 'withdrawn'].includes(decision.kind)
      && revision(decision.revision) && decision.revision >= item.revision && decision.at >= item.at
      && (decision.actorId === clientId) === (decision.kind !== 'withdrawn')
  })) return false
  const { dispute, review } = row
  if ((dispute || review) && status !== 'CONCLUIDO') return false
  if (dispute && (!isAuthored(dispute) || dispute.actorId !== clientId || !shortText(dispute.reason, true)
    || (dispute.response && (!isAuthored(dispute.response) || dispute.response.actorId === clientId
      || dispute.response.at < dispute.at || !shortText(dispute.response.text, true)))
    || (dispute.closure && (!isAuthored(dispute.closure) || !['client', 'admin'].includes(dispute.closure.by)
      || (dispute.closure.by === 'client') !== (dispute.closure.actorId === clientId)
      || dispute.closure.at < (dispute.response?.at ?? dispute.at)
      || !shortText(dispute.closure.reason, dispute.closure.by === 'admin'))))) return false
  if (review && (!isAuthored(review) || review.actorId !== clientId || !Number.isInteger(review.score)
    || review.score < 1 || review.score > 5 || !shortText(review.comment))) return false
  return row.revision === row.agreements.reduce((total, item) => total + (item.decision ? 2 : 1), 0)
    + (dispute ? 1 + Number(!!dispute.response) + Number(!!dispute.closure) : 0) + Number(!!review)
}

export function ratingStats(rows: readonly FreightRequest[]) {
  const totals = new Map<string, { sum: number; count: number }>()
  for (const row of rows) {
    const review = row.freight?.aftercare?.review
    if (!review) continue
    const key = providerKey(row.recipient)
    const total = totals.get(key) ?? { sum: 0, count: 0 }
    totals.set(key, { sum: total.sum + review.score, count: total.count + 1 })
  }
  return new Map([...totals].map(([key, { sum, count }]) => [key, { average: sum / count, count }]))
}
