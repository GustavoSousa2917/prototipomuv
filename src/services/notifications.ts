import { contractedFreightRoutes, driverFreightRoute, driverInvitationsRoute, driverOwnLinksRoute, environmentRoutes, freightRequestRoutes } from '../constants/environmentRoutes'
import { freightEventLabels, isTerminalFreight, occurrenceLabels, responseLabels } from '../domain/freightRequest'
import type { FreightRequest } from '../domain/freightRequest'
import { providerKey } from '../domain/providerReference'
import { driverLinkRepository } from '../repositories/driverLinkRepository'
import { driverVerificationRepository } from '../repositories/driverVerificationRepository'
import { freightRequestRepository } from '../repositories/freightRequestRepository'
import { notificationReadsRepository } from '../repositories/notificationReadsRepository'
import { providerAuthorizationRepository } from '../repositories/providerAuthorizationRepository'
import { activeAuthorizationAdministrator } from './authorizationAdministration'
import { withAuthMutation } from './authMutation'
import { resolveRequestScope } from './freightRequestQueries'
import type { RequestAudience } from './freightRequestQueries'
import { linkedFreightActor } from './operationalFreightQueries'

export type NotificationAudience = RequestAudience | 'admin' | 'linkedDriver'

function recipient(audience: NotificationAudience) {
  if (audience === 'admin') {
    const admin = activeAuthorizationAdministrator()
    return admin && { kind: 'admin' as const, id: admin.id, context: 'admin' }
  }
  if (audience === 'linkedDriver') {
    const actor = linkedFreightActor()
    return actor.kind === 'ready' ? { kind: 'driver' as const, id: actor.userId, context: actor.context, link: actor.link } : null
  }
  const scope = resolveRequestScope(audience)
  if (!scope) return null
  return scope.kind === 'client' ? { kind: 'client' as const, id: scope.id, context: 'client' }
    : { kind: 'provider' as const, id: scope.userId, context: scope.contextKey, provider: scope.provider }
}

type Recipient = NonNullable<ReturnType<typeof recipient>>
type Notice = { id: string; at: string; title: string; to: string }
export type Notification = Notice & { read: boolean }
const namespace = (actor: Recipient) => JSON.stringify([actor.id, actor.context,
  actor.kind === 'provider' ? providerKey(actor.provider) : null])

function append(target: Notice[], type: string, event: { id: string; at: string }, title: string, to: string) {
  target.push({ id: type + ':' + event.id, at: event.at, title, to })
}

function belongsTo(actor: Recipient, row: FreightRequest) {
  if (actor.kind === 'client') return row.clientId === actor.id
  if (actor.kind === 'provider') return providerKey(row.recipient) === providerKey(actor.provider)
    && (actor.provider.kind !== 'autonomous' || !row.freight || row.freight.autonomousResponsibleId === actor.id)
  if (actor.kind === 'admin') return Boolean(row.freight?.aftercare?.dispute)
  const freight = row.freight
  const assignment = freight?.operational?.assignments.at(-1)
  return Boolean(freight && !isTerminalFreight(freight.status) && assignment
    && assignment.linkId === actor.link.id && assignment.professionalId === actor.link.professionalId
    && providerKey(row.recipient) === providerKey(actor.link.organization))
}

function freightNotices(actor: Recipient) {
  const notices: Notice[] = []
  for (const row of freightRequestRepository.read().filter((item) => belongsTo(actor, item))) {
    const freight = row.freight
    const provider = actor.kind === 'provider'
    const client = actor.kind === 'client'
    const admin = actor.kind === 'admin'
    const driver = actor.kind === 'driver'
    if (provider) append(notices, 'request', row.initialEvent, 'Nova solicitação de frete', freightRequestRoutes[actor.provider.kind] + '/' + row.id)
    if (client && row.response) append(notices, 'response', row.response.event, responseLabels[row.response.kind], freightRequestRoutes.client + '/' + row.id)
    if (!freight) continue
    const to = admin ? '/admin/contestacoes/' + freight.id : driver ? driverFreightRoute + '/' + freight.id
      : contractedFreightRoutes[provider ? actor.provider.kind : 'client'] + '/' + freight.id
    if (provider) append(notices, 'contract', freight.event, 'Contratação confirmada', to)
    const history = freight.operational
    const currentAssignment = history?.assignments.at(-1)
    if (client || driver) {
      for (const assignment of driver ? (currentAssignment ? [currentAssignment] : []) : history?.assignments ?? []) {
        append(notices, 'assignment', assignment.event, assignment.event.kind === 'assigned' ? 'Recursos designados' : 'Recursos substituídos', to)
      }
    }
    if (!admin) {
      for (const event of history?.events ?? []) {
        if (driver && event.assignmentId !== currentAssignment?.id) continue
        const title = event.occurrenceCategory ? 'Ocorrência operacional · ' + occurrenceLabels[event.occurrenceCategory]
          : freightEventLabels[event.action]
        append(notices, 'operation', event, title, to)
      }
    }
    const aftercare = freight.aftercare
    if (client || provider) {
      for (const agreement of aftercare?.agreements ?? []) {
        if (client) append(notices, 'agreement', agreement, 'Alteração de acordo proposta', to)
        const decision = agreement.decision
        if (decision && (decision.kind === 'withdrawn' ? client : provider)) {
          const label = { accepted: 'aceita', rejected: 'recusada', withdrawn: 'retirada' }[decision.kind]
          append(notices, 'agreement-decision', decision, 'Alteração de acordo ' + label, to)
        }
      }
      if (provider && aftercare?.review) append(notices, 'review', aftercare.review, 'Nova avaliação do prestador', to)
    }
    const dispute = aftercare?.dispute
    if (dispute && !driver) {
      if (provider || admin) append(notices, 'dispute', dispute, 'Contestação aberta', to)
      if ((client || admin) && dispute.response) append(notices, 'dispute-response', dispute.response, 'Resposta à contestação registrada', to)
      if (dispute.closure && actor.id !== dispute.closure.actorId) append(notices, 'dispute-closure', dispute.closure, 'Contestação encerrada', to)
    }
  }
  return notices
}

function authorizationNotices(actor: Recipient) {
  if (actor.kind !== 'provider') return []
  return providerAuthorizationRepository.read().flatMap((attempt) => {
    if (!attempt.decision || attempt.requester.id !== actor.id || providerKey(attempt.provider) !== providerKey(actor.provider)) return []
    return [{ id: 'authorization:' + attempt.id, at: attempt.decision.decidedAt,
      title: attempt.decision.status === 'APPROVED' ? 'Autorização aprovada' : 'Autorização rejeitada',
      to: environmentRoutes[actor.provider.kind] + '/autorizacoes' }]
  })
}

function linkNotices(actor: Recipient) {
  if (actor.kind === 'admin' || actor.kind === 'driver'
    || (actor.kind === 'provider' && actor.provider.kind === 'autonomous')) return []
  const { invitations, links } = driverLinkRepository.read()
  const notices: Notice[] = []
  const organization = actor.kind === 'provider' ? environmentRoutes[actor.provider.kind] + '/motoristas' : null
  for (const item of invitations) {
    if (actor.kind === 'client' && item.recipientId === actor.id) {
      append(notices, 'invitation', { id: item.id, at: item.createdAt }, 'Convite para vínculo recebido', driverInvitationsRoute)
      if (item.status === 'canceled') append(notices, 'invitation-decision', { id: item.id, at: item.decision.at }, 'Convite para vínculo cancelado', driverInvitationsRoute)
    }
    if (actor.kind === 'provider' && organization && providerKey(item.organization) === providerKey(actor.provider)
      && (item.status === 'accepted' || item.status === 'declined')) {
      append(notices, 'invitation-decision', { id: item.id, at: item.decision.at },
        item.status === 'accepted' ? 'Convite para vínculo aceito' : 'Convite para vínculo recusado', organization)
    }
  }
  const own = links.filter((item) => actor.kind === 'provider' ? providerKey(item.organization) === providerKey(actor.provider)
    : item.acceptedBy === actor.id)
  for (const item of own) {
    const to = organization ? organization + '/' + item.id : driverOwnLinksRoute
    if (actor.kind !== 'provider') append(notices, 'link', { id: item.id, at: item.acceptedAt }, 'Vínculo estabelecido', to)
    if (item.status === 'ended') append(notices, 'link-end', { id: item.id, at: item.ending.at }, 'Vínculo encerrado', to)
  }
  if (actor.kind === 'client') {
    const ownedIds = new Set(own.map(({ id }) => id))
    for (const item of driverVerificationRepository.read(links)) {
      if (ownedIds.has(item.linkId)) append(notices, 'verification', item,
        item.result === 'approved' ? 'Vínculo verificado pela organização' : 'Verificação de vínculo rejeitada', driverOwnLinksRoute)
    }
  }
  return notices
}

function derive(actor: Recipient) {
  const found = new Map<string, Notice>()
  let incomplete = false
  for (const read of [freightNotices, authorizationNotices, linkNotices]) {
    try {
      for (const notice of read(actor)) found.set(notice.id, notice)
    } catch {
      incomplete = true
    }
  }
  return { items: [...found.values()].sort((a, b) => b.at.localeCompare(a.at) || a.id.localeCompare(b.id)), incomplete }
}

export function queryNotifications(audience: NotificationAudience) {
  try {
    const actor = recipient(audience)
    if (!actor) return { kind: 'denied' } as const
    const { items, incomplete } = derive(actor)
    const read = notificationReadsRepository.forContext(namespace(actor))
    return { kind: 'ready', items: items.map((notice) => ({ ...notice, read: read.has(notice.id) })), incomplete } as const
  } catch {
    return { kind: 'unavailable' } as const
  }
}

export async function markNotifications(audience: NotificationAudience, id?: string) {
  try {
    const actor = recipient(audience)
    if (!actor) return 'denied'
    const key = namespace(actor)
    return await withAuthMutation(async () => {
      const current = recipient(audience)
      if (!current || key !== namespace(current)) return 'denied'
      const ids = derive(current).items.filter((item) => id === undefined || item.id === id).map((item) => item.id)
      if (id !== undefined && !ids.length) return 'denied'
      notificationReadsRepository.mark(key, ids)
      return 'saved'
    })
  } catch {
    return 'unavailable'
  }
}
