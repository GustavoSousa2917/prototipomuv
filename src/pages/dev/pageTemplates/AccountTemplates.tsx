import { Building2, Plus, UserRound } from 'lucide-react'
import { useState } from 'react'
import type { ReactNode } from 'react'

import Avatar from '../../../components/common/Avatar'
import CardHeading from '../../../components/common/CardHeading'
import Logo from '../../../components/common/Logo'
import { actingContextIcons } from '../../../components/common/actingContextIcons'
import Modal from '../../../components/feedback/Modal'
import { PageIntro } from './PreviewIntro'
import Badge from '../../../components/ui/Badge'
import Button from '../../../components/ui/Button'
import Input from '../../../components/ui/Input'
import RadioGroup from '../../../components/ui/RadioGroup'

const roles = [
  { value: 'cliente', label: 'Cliente', icon: actingContextIcons.client, description: 'Acompanhe seus pedidos e fretes contratados.' },
  { value: 'autonomo', label: 'Prestador autônomo', icon: actingContextIcons.autonomous, description: 'Consulte suas solicitações e seus fretes como prestador autônomo.' },
  { value: 'via-norte', label: 'Empresa · Via Norte', icon: Building2, description: 'Responsável pela operação e pelas designações da Via Norte.' },
  { value: 'rota-leste', label: 'Empresa · Rota Leste', icon: Building2, description: 'Responsável pela operação e pelas designações da Rota Leste.' },
  { value: 'motorista-via-norte', label: 'Motorista vinculado · Via Norte', icon: actingContextIcons.linkedDriver, description: 'Consulte os fretes designados no vínculo com a Via Norte.' },
  { value: 'motorista-rota-leste', label: 'Motorista vinculado · Rota Leste', icon: actingContextIcons.linkedDriver, description: 'Consulte os fretes designados no vínculo com a Rota Leste.' },
] as const

function AccountShell({ children, centered = false }: { children: ReactNode; centered?: boolean }) {
  return <div className="pt-page pt-entry pt-account-template">
    <header className="pt-entry-header"><div className="pt-wrap"><Logo variant="inverse" /></div></header>
    <main className={`pt-wrap pt-entry-main pt-account-template-main${centered ? ' pt-account-template-centered' : ''}`}>{children}</main>
    <footer className="pt-entry-footer">Protótipo acadêmico · Dados fictícios</footer>
  </div>
}

function RoleCard({ role, current = false, children }: { role: typeof roles[number]; current?: boolean; children?: ReactNode }) {
  return <li className="pt-account-template-card" data-current={current || undefined}>
    <CardHeading title={role.label} icon={role.icon} level={3} meta={role.description}
      status={current ? <Badge variant="success">Perfil ativo</Badge> : undefined} />
    {children}
  </li>
}

function AccountPreview({ multiple, initiallyEditing }: { multiple: boolean; initiallyEditing: boolean }) {
  const [editing, setEditing] = useState(initiallyEditing)
  const [identity, setIdentity] = useState({ name: 'Lia Santos', phone: '(85) 90000-0000' })

  return <AccountShell>
    <PageIntro title="Minha conta" description="Gerencie seus dados pessoais e os perfis da sua conta MUV." />
    <div className="pt-account-template-identity">
      <Avatar name={identity.name} size="lg" />
      <div><h2>{identity.name}</h2><p>Titular da conta</p></div>
    </div>
    <div className="pt-account-template-grid">
      <section className="pt-account-template-personal" aria-labelledby="account-personal">
        <h2 id="account-personal">Dados pessoais</h2>
        <dl className="pt-account-facts">
          <div><dt>CPF (somente leitura)</dt><dd>000.000.000-00</dd></div>
          <div><dt>E-mail (somente leitura)</dt><dd>lia@exemplo.invalid</dd></div>
          {!editing && <div><dt>Telefone</dt><dd>{identity.phone}</dd></div>}
          <div><dt>Perfil inicial</dt><dd>Cliente</dd></div>
          <div><dt>Data de cadastro</dt><dd>14/11/2026</dd></div>
        </dl>
        {editing ? <form className="pt-form" onSubmit={(event) => {
          event.preventDefault()
          const data = new FormData(event.currentTarget)
          setIdentity({ name: String(data.get('name')), phone: String(data.get('phone')) })
          setEditing(false)
        }}>
          <Input label="Nome completo" name="name" autoFocus required defaultValue={identity.name} />
          <Input label="Telefone" name="phone" type="tel" required defaultValue={identity.phone} />
          <div className="pt-register-actions"><Button variant="outline" onClick={() => setEditing(false)}>Cancelar</Button>
            <Button type="submit">Salvar na prévia</Button></div>
        </form> : <Button variant="outline" onClick={() => setEditing(true)}>Editar dados</Button>}
      </section>
      <section className="pt-account-template-section" aria-labelledby="account-roles">
        <h2 id="account-roles">Meus perfis</h2>
        <ul className="pt-account-template-list">
          {(multiple ? roles : [roles[0]]).map((role) =>
            <RoleCard key={role.value} role={role} current={role.value === 'cliente'} />)}
        </ul>
        {multiple && <a className="pt-secondary-link" href="?modelo=selecao&estado=atuacao-dialogo">Trocar perfil</a>}
      </section>
      <section className="pt-account-template-add" aria-label="Adicionar perfil">
        <CardHeading title="Adicionar perfil" icon={Plus} wrapIdentity
          meta="Use a mesma conta para iniciar outro cadastro. Cada perfil profissional tem seu próprio cadastro e suas verificações." />
        <div className="pt-account-template-actions">
          <a className="pt-primary-link" href={`?modelo=conta&estado=${multiple ? 'prestador-com' : 'prestador-sem'}`}>Área do prestador</a>
          <a className="pt-secondary-link" href="?modelo=cadastro&estado=motorista">Cadastro de motorista vinculado</a>
        </div>
      </section>
    </div>
  </AccountShell>
}

function ProviderPreview({ existing }: { existing: boolean }) {
  return <AccountShell>
    <PageIntro title="Área do prestador" description="Acesse seus perfis profissionais ou inicie um novo cadastro." />
    <section className="pt-account-template-section" aria-labelledby="provider-roles">
      <h2 id="provider-roles">Perfis profissionais cadastrados</h2>
      {existing ? <>
        <ul className="pt-account-template-list pt-account-template-three">
          <RoleCard role={roles[1]} current>
            <a className="pt-secondary-link" href="?modelo=cadastro&estado=autonomo-edicao">Editar cadastro autônomo</a>
          </RoleCard>
          <RoleCard role={roles[2]}>
            <a className="pt-secondary-link" href="?modelo=cadastro&estado=empresa-edicao">Editar cadastro da Via Norte</a>
          </RoleCard>
          <RoleCard role={roles[4]}>
            <a className="pt-secondary-link" href="?modelo=cadastro&estado=motorista-edicao">Editar cadastro de motorista</a>
          </RoleCard>
        </ul>
        <div><a className="pt-secondary-link" href="?modelo=selecao&estado=atuacao">Escolher perfil para acessar</a></div>
      </> : <p className="pt-account-template-note">Esta conta demonstrativa ainda não tem perfis profissionais cadastrados.</p>}
    </section>
    <section className="pt-account-template-section" aria-labelledby="provider-registration">
      <h2 id="provider-registration">Novos cadastros profissionais</h2>
      <p className="pt-account-template-note">O cadastro profissional não concede autorização para prestar serviços.</p>
      <ul className="pt-account-template-list pt-account-template-three">
        {!existing && <li className="pt-account-template-card">
          <CardHeading title="Prestador autônomo" icon={actingContextIcons.autonomous} level={3}
            meta="Inicie seu cadastro para oferecer fretes de forma independente." />
          <a className="pt-secondary-link" href="?modelo=cadastro&estado=autonomo">Iniciar cadastro autônomo</a>
        </li>}
        <li className="pt-account-template-card">
          <CardHeading title="Empresa" icon={Building2} level={3}
            meta="Cadastre uma empresa para organizar a operação de fretes." />
          <a className="pt-secondary-link" href="?modelo=cadastro&estado=empresa">Cadastrar empresa</a>
        </li>
        {!existing && <li className="pt-account-template-card">
          <CardHeading title="Motorista vinculado" icon={actingContextIcons.linkedDriver} level={3}
            meta="Cadastre sua habilitação. O vínculo depende de convite da empresa e de seu aceite." />
          <a className="pt-secondary-link" href="?modelo=cadastro&estado=motorista">Iniciar cadastro de motorista</a>
        </li>}
      </ul>
    </section>
    <div><a className="pt-secondary-link" href={`?modelo=conta&estado=${existing ? 'multiplas' : 'padrao'}`}>Voltar à Minha conta</a></div>
  </AccountShell>
}

export function AccountTemplates({ variant }: { variant: string }) {
  if (variant === 'prestador-sem' || variant === 'prestador-com') return <ProviderPreview existing={variant === 'prestador-com'} />
  return <AccountPreview multiple={variant !== 'padrao'} initiallyEditing={variant === 'edicao'} />
}

export function ActingTemplate({ dialog }: { dialog: boolean }) {
  const [open, setOpen] = useState(dialog)
  const [current, setCurrent] = useState('cliente')
  const [selected, setSelected] = useState('')
  const [message, setMessage] = useState('')
  const currentRole = roles.find((role) => role.value === current)
  function close() {
    setOpen(false)
    setSelected('')
  }
  function confirm() {
    const next = roles.find((role) => role.value === selected)
    if (!next) return
    setCurrent(next.value)
    setMessage(`Perfil em uso nesta prévia: ${next.label}.`)
    close()
  }
  const choices = <RadioGroup className="pt-entry-options pt-account-template-options" name="acting-preview" label="Perfis disponíveis"
    variant="card" orientation="horizontal" options={roles.map((role) => ({
      ...role, status: role.value === current ? 'Perfil em uso' : undefined,
    }))} value={selected} onChange={setSelected} />
  const active = <p className="pt-account-template-note"><strong>Perfil em uso:</strong> {currentRole?.label}</p>
  const apply = <Button onClick={confirm} disabled={!selected || selected === current}>Confirmar perfil</Button>
  return <AccountShell centered>
    <PageIntro title={dialog ? 'Meus perfis' : 'Selecionar perfil'}
      description="Escolha entre os perfis disponíveis nesta conta demonstrativa." />
    <CardHeading title="Lia Santos" icon={UserRound} meta="Titular da conta" />
    {active}
    <p role="status" className={message ? '' : 'sr-only'}>{message}</p>
    {dialog ? <div><Button autoFocus onClick={() => setOpen(true)}>Trocar perfil</Button></div> : <>
      {choices}
      <div className="pt-register-actions"><a className="pt-secondary-link" href="?modelo=conta&estado=multiplas">Voltar</a>{apply}</div>
    </>}
    {dialog && <div className="pt-account-template-dialog"><Modal open={open} onClose={close} size="lg" title="Trocar perfil"
      footer={<><Button variant="outline" onClick={close}>Cancelar</Button>{apply}</>}>
      {active}
      <div className="pt-account-template-dialog-options">{choices}</div>
    </Modal></div>}
    {dialog && <div><a className="pt-secondary-link" href="?modelo=conta&estado=multiplas">Voltar à Minha conta</a></div>}
  </AccountShell>
}
