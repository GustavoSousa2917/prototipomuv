import { Mail, Send, UserRound, UsersRound } from 'lucide-react'
import { actingContextIcons } from '../../components/common/actingContextIcons'
import PageHeader from '../../components/common/PageHeader'
import CardHeading from '../../components/common/CardHeading'
import Badge from '../../components/ui/Badge'
import { useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router'
import Alert from '../../components/feedback/Alert'
import ConfirmDialog from '../../components/feedback/ConfirmDialog'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Input from '../../components/ui/Input'
import { accountRoute, driverProfessionalRoute } from '../../constants/environmentRoutes'
import { useAuth } from '../../contexts/authContext'
import { contextKey } from '../../domain/accountAccess'
import { isCnhCurrent } from '../../domain/driverProfessional'
import type { OrganizationReference } from '../../domain/driverLink'
import { organizationKinds } from '../../domain/organization'
import { readOwnDriverProfessional } from '../../services/driverProfessional'
import {
  decideDriverInvitation, readDriverInvitations, readOrganizationDrivers, sendDriverInvitation,
} from '../../services/driverLinks'

import { readDriverLinkDetails } from '../../services/driverVerification'
import { VerificationSummary } from './DriverVerificationPage'

const labels = { pending: 'Pendente', accepted: 'Aceito', declined: 'Recusado', canceled: 'Cancelado' }
const invitationVariants = { pending: 'warning', accepted: 'success', declined: 'neutral', canceled: 'neutral' } as const
const linkLabels = { active: 'Ativo', ended: 'Encerrado' }
const actionLabels = { accept: 'Aceitar', decline: 'Recusar', cancel: 'Cancelar' }
const linkStyle = 'font-semibold text-primary underline underline-offset-2'
const date = (value: string) => new Date(value).toLocaleString('pt-BR')
const errors = {
  denied: 'O acesso mudou. Confira a conta e o contexto ativos.',
  stale: 'Este convite já foi concluído. Confira o histórico.',
  missingProfile: 'Cadastre a habilitação profissional para aceitar o convite.',
  missingOrganization: 'A organização remetente está indisponível.',
  storageError: 'Não foi possível gravar a operação. Os registros anteriores foram preservados.',
  invalidEmail: 'Informe o e-mail completo da conta no MUV.',
}
const readError = 'Não foi possível consultar os registros neste contexto.'
type Action = keyof typeof actionLabels

function useInvitationFlow(userId: string, organization?: OrganizationReference) {
  const { refreshSession } = useAuth()
  const [confirmation, setConfirmation] = useState<{ id: string; action: Action; label: string }>()
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState<{ message: string; error?: boolean }>()
  const pending = useRef(false)
  const feedback = useRef<HTMLDivElement>(null)
  function report(message: string, error = false) {
    setNotice({ message, error })
    requestAnimationFrame(() => feedback.current?.focus())
  }
  async function run(operation: () => Promise<void>) {
    if (pending.current) return
    pending.current = true
    setBusy(true)
    try {
      await operation()
      refreshSession()
    } finally {
      pending.current = false
      setBusy(false)
    }
  }
  function decide() {
    if (!confirmation) return
    void run(async () => {
      const { id, action } = confirmation
      const result = await decideDriverInvitation(userId, id, action === 'cancel' && organization
        ? { kind: 'cancel', organization }
        : { kind: action === 'accept' ? 'accept' : 'decline' })
      setConfirmation(undefined)
      if (result.kind !== 'saved') report(errors[result.kind], true)
      else report(action === 'accept'
        ? 'Vínculo ativo. Para acessá-lo, selecione o novo contexto em Minha conta. A verificação organizacional é uma etapa independente.'
        : action === 'decline' ? 'Convite recusado.' : 'Convite cancelado.')
    })
  }
  const title = confirmation ? actionLabels[confirmation.action] + ' convite' : ''
  return {
    busy, run, report, setConfirmation,
    feedback: <div tabIndex={-1} ref={feedback}>{notice && <Alert role={notice.error ? 'alert' : 'status'}
      variant={notice.error ? 'danger' : 'success'}>{notice.message}</Alert>}</div>,
    dialog: <ConfirmDialog open={!!confirmation} onClose={() => setConfirmation(undefined)} onConfirm={decide}
      title={title} description={confirmation?.label ?? ''} confirmLabel={title}
      variant={confirmation?.action === 'accept' ? 'primary' : 'danger'} loading={busy} />,
  }
}

function OrganizationDrivers({ userId, organization }: { userId: string; organization: OrganizationReference }) {
  const data = readOrganizationDrivers(userId, organization)
  const flow = useInvitationFlow(userId, organization)
  const reviews = readDriverLinkDetails({ kind: 'organization', userId, organization })
  const [email, setEmail] = useState('')
  const [invalid, setInvalid] = useState(false)
  function send(event: FormEvent) {
    event.preventDefault()
    void flow.run(async () => {
      const result = await sendDriverInvitation(userId, organization, email)
      setInvalid(result.kind === 'invalidEmail')
      if (result.kind === 'processed') {
        setEmail('')
        flow.report('Consulta processada. Confira os convites enviados para acompanhar novos registros.')
      } else flow.report(errors[result.kind], true)
    })
  }
  if (data.kind !== 'ready') return <Alert role="alert" variant="danger">{readError}</Alert>
  return <div className="space-y-5 [overflow-wrap:anywhere]">
    <PageHeader title="Motoristas" description={organizationKinds[organization.kind] + ' · ' + data.label} />
    {flow.feedback}
    <Card className="space-y-4">
      <CardHeading wrapIdentity title="Convidar motorista" icon={Send} meta="Informe o e-mail exato da conta do motorista no MUV." />
      <form className="flex flex-wrap items-start gap-3" onSubmit={send} noValidate>
        <div className="min-w-0 flex-[1_1_16rem]"><Input type="email" label="E-mail da conta no MUV" name="email" autoComplete="off" required value={email}
          disabled={flow.busy} error={invalid ? errors.invalidEmail : undefined}
          onChange={(event) => { setEmail(event.target.value); setInvalid(false) }} /></div>
        <Button className="sm:self-end" type="submit" disabled={flow.busy}>Enviar convite</Button>
      </form>
    </Card>
    <div className="grid min-w-0 items-start gap-4 xl:grid-cols-2">
      <Card className="space-y-4">
        <CardHeading wrapIdentity title="Motoristas vinculados" icon={UsersRound} />
        {reviews.kind !== 'ready' && <Alert role="alert" variant="danger">Não foi possível consultar as verificações.</Alert>}
        {data.links.length ? (['active', 'ended'] as const).map((status) => {
          const rows = data.links.filter((row) => row.status === status)
          if (!rows.length) return null
          return <section key={status} className="space-y-1">
            <h3 className="font-semibold">{status === 'active' ? 'Ativos' : 'Encerrados'}</h3>
            <ul className="space-y-3">{rows.map((row) => {
              const detail = reviews.kind === 'ready' && reviews.links.find(({ id }) => id === row.id)
              return <li key={row.id}><Card padding="sm" className="space-y-3 bg-background">
                <CardHeading wrapIdentity title={row.name ?? 'Identidade profissional indisponível'} icon={UserRound} level={3}
                  meta={`Aceite em ${date(row.acceptedAt)}`} status={detail ? undefined : <Badge variant={row.status === 'active' ? 'success' : 'neutral'}>{linkLabels[row.status]}</Badge>} />
                {detail && <VerificationSummary detail={detail} />}
                <Link className={linkStyle} to={row.id}>Consultar vínculo de {row.name ?? 'motorista'}</Link>
              </Card></li>
            })}</ul>
          </section>
        }) : <p>Nenhum motorista vinculado.</p>}
      </Card>
      <Card className="space-y-4">
        <CardHeading wrapIdentity title="Convites enviados" icon={Mail} />
        {data.invitations.length ? <ul className="space-y-3">{data.invitations.map((row) => <li key={row.id}>
          <Card padding="sm" className="space-y-3">
          <CardHeading wrapIdentity level={3} title={row.email} meta={`Envio em ${date(row.sentAt)}`}
            status={<Badge variant={invitationVariants[row.status]}>{labels[row.status]}</Badge>} />
          {row.decidedAt && <p className="text-muv-small text-muted">Conclusão em {date(row.decidedAt)}</p>}
          {row.status === 'pending' && <Button variant="secondary" disabled={flow.busy} onClick={() =>
            flow.setConfirmation({ id: row.id, action: 'cancel', label: 'Cancelar convite para ' + row.email + '?' })}>
            Cancelar convite
          </Button>}
          </Card>
        </li>)}</ul> : <p className="text-muted">Nenhum convite enviado.</p>}
      </Card>
    </div>
    {flow.dialog}
  </div>
}

function DriverInvitations({ userId }: { userId: string }) {
  const data = readDriverInvitations(userId)
  const profile = readOwnDriverProfessional(userId)
  const flow = useInvitationFlow(userId)
  const professional = profile.kind === 'ready' && profile.professional
  return <main className="mx-auto max-w-6xl space-y-5 px-4 py-6 [overflow-wrap:anywhere]">
    <Link className={linkStyle} to={driverProfessionalRoute}>Voltar ao perfil profissional</Link>
    <PageHeader title="Convites recebidos" description="Aceite ou recuse convites de empresas e cooperativas." />
    {flow.feedback}
    {data.kind !== 'ready' ? <Alert role="alert" variant="danger">{readError}</Alert> : <>
      {profile.kind !== 'ready' && <Alert variant="warning">Dados profissionais indisponíveis para aceite.</Alert>}
      {profile.kind === 'ready' && !professional && <Alert variant="warning">
        <Link className={linkStyle} to={driverProfessionalRoute}>Cadastre seu perfil profissional</Link> para aceitar. A recusa já está disponível.
      </Alert>}
      {professional && !isCnhCurrent(professional.cnhExpiresAt) && <Alert variant="warning">
        Sua CNH está vencida. Regularize a habilitação. O aceite do vínculo continua disponível.
      </Alert>}
      {data.invitations.length ? <ul className="grid items-start gap-4 [grid-template-columns:repeat(auto-fit,minmax(min(100%,23rem),1fr))]">{data.invitations.map((row) => <li key={row.id}>
        <Card className="space-y-4 border-t-4 border-t-primary">
          <CardHeading wrapIdentity title={row.organizationName} icon={actingContextIcons[row.organizationKind]} meta={organizationKinds[row.organizationKind]}
            status={<Badge variant={invitationVariants[row.status]}>{labels[row.status]}</Badge>} />
          <p className="text-muv-small text-muted">Envio em {date(row.sentAt)}</p>
          {row.decidedAt && <p className="text-muv-small text-muted">Conclusão em {date(row.decidedAt)}</p>}
          {row.linkStatus && <Badge variant={row.linkStatus === 'active' ? 'success' : 'neutral'}>Vínculo {linkLabels[row.linkStatus].toLowerCase()}</Badge>}
          {row.status === 'pending' && <div className="flex flex-wrap gap-2">
            <Button disabled={!professional || flow.busy} onClick={() =>
              flow.setConfirmation({ id: row.id, action: 'accept', label: 'Estabelecer vínculo com ' + row.organizationName + '?' })}>Aceitar</Button>
            <Button variant="secondary" disabled={flow.busy} onClick={() =>
              flow.setConfirmation({ id: row.id, action: 'decline', label: 'Recusar convite de ' + row.organizationName + '?' })}>Recusar</Button>
          </div>}
        </Card>
      </li>)}</ul> : <Card>Nenhum convite recebido.</Card>}
      <Link className={linkStyle} to={accountRoute}>Consultar contextos em Minha conta</Link>
    </>}
    {flow.dialog}
  </main>
}

export function DriverInvitationsPage() {
  const { user } = useAuth()
  return user && <DriverInvitations key={user.id} userId={user.id} />
}

export function OrganizationDriversPage() {
  const { user, access } = useAuth()
  const active = access?.activeContext
  if (!user || (active?.kind !== 'company' && active?.kind !== 'cooperative')) return null
  return <OrganizationDrivers key={user.id + ':' + contextKey(active)} userId={user.id}
    organization={{ kind: active.kind, organizationId: active.organizationId }} />
}
