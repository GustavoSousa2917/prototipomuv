import { BadgeCheck, Info, UsersRound } from 'lucide-react'
import Avatar from '../../components/common/Avatar'
import { actingContextIcons } from '../../components/common/actingContextIcons'
import Badge from '../../components/ui/Badge'
import CardHeading from '../../components/common/CardHeading'
import { useEffect, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { Link } from 'react-router'

import ContextChoices from '../../components/common/ContextChoices'
import Logo from '../../components/common/Logo'
import Alert from '../../components/feedback/Alert'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Input from '../../components/ui/Input'
import { driverProfessionalRoute, environmentRoutes } from '../../constants/environmentRoutes'
import { useAuth } from '../../contexts/authContext'
import { contextKey, contextLabel } from '../../domain/accountAccess'
import type { PersonalDetails, User } from '../../domain/userRegistration'
import { readOwnAccount, updateOwnAccount } from '../../services/manageAccount'

const purposeLabels: Record<User['initialPurpose'], string> = {
  requestFreight: 'Cliente',
  autonomous: 'Prestador autônomo',
  company: 'Empresa',
  offerFreight: 'Oferta de fretes (cadastro anterior)',
  linkedDriver: 'Motorista vinculado',
}
const dateFormat = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'long' })
const linkStyle = 'font-semibold text-primary underline underline-offset-2'

function Detail({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="min-w-0">
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="break-words font-medium">{children}</dd>
    </div>
  )
}

function AccountDetails({ userId }: { userId: string }) {
  const { refreshSession, logout } = useAuth()
  const account = readOwnAccount(userId)
  const [draft, setDraft] = useState<PersonalDetails | null>(null)
  const [errors, setErrors] = useState<Partial<Record<keyof PersonalDetails, string>>>({})
  const [message, setMessage] = useState('')
  const [saved, setSaved] = useState(false)
  const [processing, setProcessing] = useState(false)
  const [loggingOut, setLoggingOut] = useState(false)
  const pending = useRef(false)
  const heading = useRef<HTMLHeadingElement>(null)
  const personalSection = useRef<HTMLDivElement>(null)
  const restoreFocus = useRef(false)
  const editing = draft !== null

  useEffect(() => {
    heading.current?.focus()
  }, [])

  useEffect(() => {
    if (editing) personalSection.current?.querySelector<HTMLInputElement>('[name="fullName"]')?.focus()
    else if (restoreFocus.current) {
      personalSection.current?.querySelector<HTMLButtonElement>('button')?.focus()
      restoreFocus.current = false
    }
  }, [editing])

  function closeEditor() {
    restoreFocus.current = true
    setDraft(null)
    setErrors({})
    setMessage('')
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!draft || pending.current) return
    pending.current = true
    setProcessing(true)
    setMessage('')
    setErrors({})

    const result = await updateOwnAccount(userId, draft)

    pending.current = false
    setProcessing(false)
    if (result.kind === 'updated') {
      closeEditor()
      setSaved(true)
      refreshSession()
    } else if (result.kind === 'invalidFields') {
      setErrors(result.errors)
      if (result.errors.fullName) personalSection.current?.querySelector<HTMLInputElement>('[name="fullName"]')?.focus()
      else personalSection.current?.querySelector<HTMLInputElement>('[name="phone"]')?.focus()
    } else if (result.kind === 'sessionChanged') {
      refreshSession()
      setMessage('A sessão mudou. Os dados não foram salvos.')
    } else {
      setMessage('Não foi possível salvar os dados. Tente novamente.')
    }
  }

  async function exit() {
    setLoggingOut(true)
    const result = await logout()
    setLoggingOut(false)
    if (result === 'storageError') setMessage('Não foi possível encerrar a sessão. Tente novamente.')
  }

  const active = account?.activeContext
  const activeKey = active && contextKey(active)
  const phone = account?.phone.replace(/^(\d{2})(\d{4,5})(\d{4})$/, '($1) $2-$3')

  return (
    <main className="mx-auto max-w-6xl space-y-5 px-4 py-6 sm:px-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <Logo />
        <div className="flex min-w-0 flex-wrap items-center gap-x-4 gap-y-2">
          <Link to={active ? environmentRoutes[active.kind] : '/'} className={linkStyle}>Voltar ao ambiente</Link>
          <Button variant="outline" loading={loggingOut} onClick={exit}>Sair da conta</Button>
        </div>
      </header>
      <h1 ref={heading} tabIndex={-1} className="w-fit text-muv-h1 font-bold">Minha conta</h1>
      {message && <Alert role="alert" variant="danger">{message}</Alert>}
      {saved && <Alert role="status" variant="success">Dados atualizados.</Alert>}
      {!account ? <Alert role="alert" variant="danger">Não foi possível consultar sua conta.</Alert> : (
        <div className="grid min-w-0 items-start gap-5 lg:grid-cols-2">
          <div className="min-w-0 space-y-5">
            <div ref={personalSection}>
              <Card className="space-y-4 border-t-4 border-t-primary">
                <CardHeading wrapIdentity title={account.fullName} meta="Titular da conta"
                  identity={<span aria-hidden="true"><Avatar name={account.fullName} size="lg" /></span>} />
                <dl className="grid gap-4 sm:grid-cols-2">
                  {!draft && <Detail label="Telefone">{phone}</Detail>}
                  <Detail label="CPF (somente leitura)">{account.cpf.replace(/^(\d{3})(\d{3})(\d{3})(\d{2})$/, '$1.$2.$3-$4')}</Detail>
                  <Detail label="E-mail (somente leitura)">{account.email}</Detail>
                </dl>
                {draft ? (
                  <form noValidate onSubmit={save} aria-busy={processing} className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Input label="Nome completo" name="fullName" autoComplete="name" required readOnly={processing}
                        value={draft.fullName} error={errors.fullName} onChange={(event) => setDraft({ ...draft, fullName: event.target.value })} />
                      <Input label="Telefone" type="tel" name="phone" autoComplete="tel-national" required readOnly={processing}
                        value={draft.phone} error={errors.phone} onChange={(event) => setDraft({ ...draft, phone: event.target.value })} />
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Button type="submit" loading={processing}>Salvar alterações</Button>
                      <Button variant="secondary" disabled={processing} onClick={closeEditor}>Cancelar</Button>
                    </div>
                  </form>
                ) : (
                  <Button onClick={() => {
                    setSaved(false)
                    setMessage('')
                    setDraft({ fullName: account.fullName, phone: phone ?? '' })
                  }}>Editar dados</Button>
                )}
              </Card>
            </div>
            {account.contexts.some(({ kind }) => kind === 'client') && <Card className="space-y-2">
              <CardHeading wrapIdentity title="Motorista vinculado" icon={BadgeCheck} />
              <Link to={driverProfessionalRoute} className={linkStyle}>Cadastrar ou consultar perfil profissional</Link>
            </Card>}
          </div>
          <div className="min-w-0 space-y-5">
            <Card className="space-y-4">
              <CardHeading wrapIdentity title="Atuações da conta" icon={UsersRound} meta={account.contexts.length > 1 && !editing ? "Selecione uma atuação para acessar seu ambiente." : undefined} />
              {account.contexts.length > 1 && !editing ? (
                <ContextChoices contexts={account.contexts} />
              ) : (
                <ul className="space-y-2">
                  {account.contexts.map((context) => (
                    <li key={contextKey(context)}>
                      <Card padding="sm">
                        <CardHeading wrapIdentity level={3} title={contextLabel(context)} icon={actingContextIcons[context.kind]}
                          status={activeKey === contextKey(context) ? <Badge variant="success">Em uso</Badge> : undefined} />
                      </Card>
                    </li>
                  ))}
                </ul>
              )}
            </Card>
            {account.contexts.some(({ kind }) => kind === 'client') && <Link to="/prestador" className={linkStyle}>Adicionar atuação como prestador autônomo ou empresa</Link>}
            <Card className="space-y-4">
              <CardHeading wrapIdentity title="Informações da conta" icon={Info} />
              <dl className="grid gap-4 sm:grid-cols-2">
                <Detail label="Perfil inicial">{purposeLabels[account.initialPurpose]}</Detail>
                <Detail label="Data de cadastro">{dateFormat.format(new Date(account.createdAt))}</Detail>
              </dl>
              <p className="text-muted">As permissões profissionais dependem de cadastros e verificações próprios.</p>
            </Card>
          </div>
        </div>
      )}
    </main>
  )
}

export default function AccountPage() {
  const { user } = useAuth()
  return user && <AccountDetails key={user.id} userId={user.id} />
}
