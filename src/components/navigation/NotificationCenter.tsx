import TextLink from '../ui/TextLink'
import Card from '../ui/Card'
import CardHeading from '../common/CardHeading'
import Badge from '../ui/Badge'
import { useReducer, useRef, useState } from 'react'
import { Link } from 'react-router'
import { Bell } from 'lucide-react'
import Modal from '../feedback/Modal'
import Button from '../ui/Button'
import { useAuth } from '../../contexts/authContext'
import { contextKey } from '../../domain/accountAccess'
import { useFreightRefresh } from '../../pages/client/useFreightRefresh'
import { markNotifications, queryNotifications } from '../../services/notifications'
import type { NotificationAudience } from '../../services/notifications'

const linkStyle = 'font-medium text-primary underline focus-visible:outline-2 focus-visible:outline-offset-2'

type Inbox = ReturnType<typeof queryNotifications>

function useInbox(audience: NotificationAudience) {
  const [, refresh] = useReducer((count: number) => count + 1, 0)
  useFreightRefresh(refresh, true)
  return queryNotifications(audience)
}

function Feed({ audience, inbox, compact, close }: {
  audience: NotificationAudience; inbox: Inbox; compact?: boolean; close?: () => void
}) {
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState('')
  const feedback = useRef<HTMLParagraphElement>(null)
  async function mark(id?: string) {
    setBusy(true)
    const result = await markNotifications(audience, id)
    setBusy(false)
    setNotice(result === 'saved' ? 'Leitura atualizada.' : 'Não foi possível atualizar a leitura neste contexto.')
    feedback.current?.focus()
  }

  if (inbox.kind !== 'ready') return <p role="status">As notificações estão indisponíveis neste contexto.</p>
  const unread = inbox.items.filter((item) => !item.read).length
  const visible = compact ? inbox.items.slice(0, 5) : inbox.items
  return <div className="space-y-3 [overflow-wrap:anywhere]">
    {inbox.incomplete && <p role="status">Alguns registros não estão disponíveis no momento.</p>}
    {visible.length > 0 ? <>
      <Button variant="outline" disabled={busy || unread === 0} onClick={() => void mark()}>
        Marcar todas como lidas
      </Button>
      <ul className="space-y-2">
        {visible.map((item) => <li key={item.id}><Card padding="sm" className={`space-y-2 ${item.read ? '' : 'border-s-4 border-s-info'}`}>
          <CardHeading title={item.title} icon={Bell} level={2}
            meta={<time dateTime={item.at}>{new Date(item.at).toLocaleString('pt-BR')}</time>}
            status={<Badge variant={item.read ? 'neutral' : 'info'}>{item.read ? 'Lida' : 'Não lida'}</Badge>} />
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <TextLink to={item.to} onClick={close} aria-label={`Abrir registro: ${item.title}`}>Abrir registro</TextLink>
            {!item.read && <Button variant="ghost" disabled={busy} onClick={() => void mark(item.id)}>Marcar como lida</Button>}
          </div>
        </Card></li>)}
      </ul>
    </> : <p>Nenhuma notificação disponível.</p>}
    <p role="status" tabIndex={-1} ref={feedback}>{notice}</p>
  </div>
}

function BellForContext({ audience, to, onOpen }: { audience: NotificationAudience; to: string; onOpen?: () => void }) {
  const [open, setOpen] = useState(false)
  const inbox = useInbox(audience)
  const unread = inbox.kind === 'ready' ? inbox.items.filter((item) => !item.read).length : null
  const close = () => setOpen(false)
  return <>
    <button type="button" aria-label={unread === null ? 'Notificações' : `Notificações, ${unread} não lidas`}
      aria-haspopup="dialog" aria-expanded={open} onClick={() => { onOpen?.(); setOpen(true) }}
      className="relative flex size-11 shrink-0 items-center justify-center rounded-muv-button text-primary hover:bg-primary-light">
      <Bell size={21} aria-hidden="true" />
      {!!unread && <span aria-hidden="true" className="absolute right-0 top-0 rounded-full bg-primary px-1 text-xs text-white">{unread > 99 ? '99+' : unread}</span>}
    </button>
    <Modal title="Notificações" open={open} onClose={close}>
      <div className="space-y-3">
        <Link className={linkStyle} to={to} onClick={close} data-modal-initial-focus>Ver todas as notificações</Link>
        <Feed audience={audience} inbox={inbox} compact close={close} />
      </div>
    </Modal>
  </>
}

export default function NotificationBell({ to, onOpen }: { to: string; onOpen?: () => void }) {
  const { access, user } = useAuth()
  const active = access?.activeContext
  return active && user ? <BellForContext key={JSON.stringify([user.id, contextKey(active)])} audience={active.kind} to={to} onOpen={onOpen} /> : null
}

export function NotificationsPage({ audience }: { audience: NotificationAudience }) {
  const inbox = useInbox(audience)
  const { user, access } = useAuth()
  const context = access?.activeContext
  return <section className="space-y-4">
    <h1 className="text-muv-h1 font-bold">Notificações</h1>
    <Feed key={JSON.stringify([user?.id, context && contextKey(context)])} audience={audience} inbox={inbox} />
  </section>
}
