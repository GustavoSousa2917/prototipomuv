import { useId, useState } from 'react'
import type { ReactNode } from 'react'
import { ArrowRight, Bell, ChevronDown, ChevronRight, ClipboardList, House, Menu, Route, UserRound, UsersRound } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import AccessibilityPanel from '../../components/accessibility/AccessibilityPanel'
import Avatar from '../../components/common/Avatar'
import Logo from '../../components/common/Logo'
import Alert from '../../components/feedback/Alert'
import Modal from '../../components/feedback/Modal'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'

const destinations = [
  ['Início', House],
  ['Solicitações', ClipboardList],
  ['Meus fretes', Route],
] as const

export function PublicHeader() {
  const [option, setOption] = useState('')
  const choices = ['Como funciona', 'Buscar frete', 'Entrar']
  function links() {
    return choices.map((choice) => <Button key={choice} variant={choice === 'Entrar' ? 'primary' : 'ghost'} size="sm"
      onClick={(event) => {
        setOption(choice)
        const disclosure = event.currentTarget.closest('details')
        if (disclosure) {
          disclosure.open = false
          disclosure.querySelector('summary')?.focus()
        }
      }}>{choice}</Button>)
  }

  return <div className="ds-nav-frame">
    <header className="ds-nav-header">
      <Logo />
      <nav className="ds-public-links" aria-label="Navegação pública da prévia">{links()}</nav>
      <details className="ds-public-menu" onKeyDown={(event) => {
        if (event.key === 'Escape' && event.currentTarget.open) {
          event.currentTarget.open = false
          event.currentTarget.querySelector('summary')?.focus()
        }
      }}>
        <summary aria-label="Menu público"><Menu size={21} aria-hidden="true" /></summary>
        <nav aria-label="Navegação pública no celular">{links()}</nav>
      </details>
    </header>
    <p className="ds-nav-feedback" role="status">{option && `Destino na prévia: ${option}`}</p>
  </div>
}

function NavigationDialog({ label, title, icon: Icon, children }: { label: string; title: string; icon?: LucideIcon; children: ReactNode }) {
  const [open, setOpen] = useState(false)
  return <>
    <Button size="sm" variant="outline" aria-haspopup="dialog" onClick={() => setOpen(true)} leftIcon={Icon && <Icon size={17} />}>{label}</Button>
    <Modal open={open} title={title} onClose={() => setOpen(false)}
      footer={<Button data-modal-initial-focus onClick={() => setOpen(false)}>Fechar prévia</Button>}>{children}</Modal>
  </>
}

export function AuthenticatedHeader() {
  return <div className="ds-nav-frame">
    <header className="ds-nav-header">
      <div className="ds-row"><Logo /><span className="ds-auth-context"><strong>Área do cliente</strong><span>Lia Santos</span></span></div>
      <nav className="ds-row" aria-label="Ações da conta fictícia">
        <NavigationDialog icon={Bell} label="Notificações" title="Notificações da conta fictícia"><Notifications /></NavigationDialog>
        <NavigationDialog icon={UserRound} label="Conta" title="Menu da conta fictícia"><AccountMenu /></NavigationDialog>
      </nav>
    </header>
  </div>
}

function NavigationChoices({ label, bottom = false }: { label: string; bottom?: boolean }) {
  const [active, setActive] = useState<string>(destinations[0][0])
  return <div className="ds-nav-frame">
    <nav aria-label={label} className={bottom ? 'ds-nav-bottom' : 'ds-nav-side'}>
      {!bottom && <>
        <div className="ds-side-profile"><Avatar name="Lia Santos" /><div><strong>Lia Santos</strong><p className="text-muv-small text-muted">Cliente</p></div></div>
        <p className="px-2 text-muv-caption font-semibold uppercase text-muted">Operação</p>
      </>}
      <ul>{destinations.map(([name, Icon]) => <li key={name}>
        <button type="button" aria-current={active === name ? 'page' : undefined} onClick={() => setActive(name)}>
          <Icon size={20} aria-hidden="true" />{name}
        </button>
      </li>)}</ul>
    </nav>
    <p className="ds-nav-feedback" role="status">Local selecionado: {active}</p>
  </div>
}

export function SideMenu() {
  return <div className="ds-side-demo"><NavigationChoices label="Menu lateral de exemplo" /></div>
}

export function BottomBar() {
  return <div className="ds-bottom-demo"><NavigationChoices label="Atalhos inferiores de exemplo" bottom /></div>
}

export function AccountMenu() {
  const [option, setOption] = useState('')
  const feedback = useId()
  return <div className="ds-flow">
    <details className="ds-account">
      <summary aria-describedby={feedback}><Avatar name="Lia Santos" />
        <span className="min-w-0"><strong>Lia Santos</strong><span className="block text-muv-small text-muted">Atuação: Cliente</span></span>
        <ChevronDown size={17} aria-hidden="true" />
      </summary>
      <ul className="ds-flow p-2">
        <li><Button variant="ghost" size="sm" leftIcon={<UserRound size={17} />} onClick={() => setOption('Minha conta')}>Minha conta</Button></li>
        <li><Button variant="ghost" size="sm" leftIcon={<UsersRound size={17} />} onClick={() => setOption('Alternar atuação')}>Alternar atuação</Button></li>
      </ul>
    </details>
    <p id={feedback} className="text-muv-small text-muted" role="status">{option && `Ação na prévia: ${option}`}</p>
  </div>
}

export function Breadcrumbs() {
  return <nav aria-label="Caminho da página de exemplo">
    <ol className="ds-row ds-breadcrumbs">
      <li><a className="ds-text-link" href="#navegacao">Catálogo de navegação</a></li>
      <li><ChevronRight size={16} aria-hidden="true" /><a className="ds-text-link" href="#cabecalho-autenticado">Área do cliente</a></li>
      <li><ChevronRight size={16} aria-hidden="true" /><span aria-current="page" className="font-semibold">Meus fretes</span></li>
    </ol>
  </nav>
}

export function Notifications() {
  const [opened, setOpened] = useState(false)
  const [read, setRead] = useState(false)
  return <div className="ds-flow">
    <div className="ds-row">
      <Bell size={20} className="text-primary" aria-hidden="true" />
      <strong>Caixa de entrada</strong><Badge variant={read ? 'neutral' : 'info'}>{read ? 'Nenhuma não lida' : '1 não lida'}</Badge>
    </div>
    <Card padding="sm" className="ds-flow">
      <p><strong>Nova proposta recebida</strong><span className="block text-muv-small text-muted">S-042 · Hoje, 09h40</span></p>
      <div className="ds-row">
        <Button size="sm" variant="outline" rightIcon={<ArrowRight size={15} />} aria-expanded={opened} onClick={() => { setOpened(!opened); setRead(true) }}>{opened ? 'Recolher proposta' : 'Ver proposta vinculada'}</Button>
        {!read && <Button size="sm" variant="ghost" onClick={(event) => {
          event.currentTarget.parentElement?.querySelector('button')?.focus()
          setRead(true)
        }}>Marcar como lida</Button>}
      </div>
      {opened && <Alert variant="info">Proposta fictícia no valor de R$ 480,00.</Alert>}
    </Card>
    <span role="status" className="sr-only">{read ? 'Notificações lidas.' : 'Uma notificação não lida.'}</span>
  </div>
}

export function AccessibilityDemo() {
  return <AccessibilityPanel sample />
}
