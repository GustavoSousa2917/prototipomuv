import {
  ArrowLeft, ArrowRight, Bell, Building2, CalendarDays, Check, ChevronRight, Clock3,
  ClipboardList, MapPin, Menu, Package, Plus, Route, Search, ShieldCheck, Truck, UsersRound, Car, IdCard, UserRound, Mail, SlidersHorizontal,
} from 'lucide-react'
import { useState } from 'react'
import type { ReactNode } from 'react'
import { AccountTemplates, ActingTemplate } from './AccountTemplates'
import Avatar from '../../../components/common/Avatar'
import { CardAmount, CardFact, CardRoute, IndicatorCard } from '../../../components/common/CardContent'
import CardHeading from '../../../components/common/CardHeading'
import { initialProfileOptions } from '../../../components/common/initialProfileOptions'
import Logo from '../../../components/common/Logo'
import StepIndicator from '../../../components/common/StepIndicator'
import Alert from '../../../components/feedback/Alert'
import EmptyState from '../../../components/feedback/EmptyState'
import Badge from '../../../components/ui/Badge'
import Button from '../../../components/ui/Button'
import Card from '../../../components/ui/Card'
import Checkbox from '../../../components/ui/Checkbox'
import DataTable from '../../../components/ui/DataTable'
import Input from '../../../components/ui/Input'
import PasswordInput from '../../../components/ui/PasswordInput'
import RadioGroup from '../../../components/ui/RadioGroup'
import Select from '../../../components/ui/Select'
import Textarea from '../../../components/ui/Textarea'
import DriverProfessionalFields from '../../../components/forms/DriverProfessionalFields'
import PreviewModalityFields from './PreviewModalityFields'
import { emptyDriverProfessional } from '../../../domain/driverProfessional'
import type { DriverProfessionalInput } from '../../../domain/driverProfessional'
import { freightOperationalStatusLabels as operation, freightRequestStatusLabels as commercial } from '../../../domain/freightRequest'
import { brazilianStates } from '../../../domain/organization'
import { vehicleTypes } from '../../../domain/vehicle'
import passengerPhoto from './passenger-photo.webp'
import freightPhoto from './freight-photo.webp'
import './pageTemplates.css'
import { PageIntro } from './PreviewIntro'
import {
  DriverRegistrationGuidance,
  ProfessionalIdentity, RegistrationSteps,
} from './ProfessionalPreviewParts'

const customer = 'Lia Santos'
const cities = { origin: 'Fortaleza, CE', destination: 'Aquiraz, CE' }
const date = '14 de dezembro · 09h'
const freightTitle = 'Entrega de encomendas'
const amount = 'R$ 184,00'

function Header({ profile, links, action }: { profile?: string; links?: ReactNode; action?: ReactNode }) {
  return <header className="pt-header">
    <div className="pt-wrap pt-header-inner">
      <Logo />
      {links && <><nav className="pt-top-links" aria-label="Navegação da página">{links}</nav>
        <details className="pt-mobile-menu"><summary aria-label="Menu"><Menu size={22} /></summary>
          <nav aria-label="Navegação da página">{links}</nav>
        </details></>}
      {profile ? <div className="pt-identity"><Bell size={19} aria-hidden="true" /><Avatar name={customer} size="sm" /><span>{profile}</span></div> :
        !links && <span className="pt-muted">Demonstração</span>}
      {action}
    </div>
  </header>
}

function Footer() {
  return <footer className="pt-footer"><div className="pt-wrap">
    <Logo size="sm" /><p>Fretes de pessoas e encomendas</p><span>Protótipo acadêmico · Dados fictícios</span>
  </div></footer>
}

function RouteNames({ origin = cities.origin, destination = cities.destination }: { origin?: string; destination?: string }) {
  return <div className="pt-route-names">
    <MapPin size={18} aria-hidden="true" /><span>{origin}</span><ArrowRight size={18} aria-label="até" /><strong>{destination}</strong>
  </div>
}

function ActionRow({ children }: { children: ReactNode }) {
  return <div className="pt-actions pt-form-actions">{children}</div>
}

function AuthLayout({ children }: { children: ReactNode }) {
  return <main className="pt-page pt-auth pt-auth-grid">
    <header className="pt-auth-mobile"><Logo variant="inverse" /></header>
    <aside className="pt-auth-visual" aria-label="Conectando pessoas, encomendas e destinos">
      <div className="pt-auth-brand"><Logo variant="inverse" size="lg" /></div>
      <div className="pt-auth-editorial">
        <p>Conectando pessoas, encomendas e destinos.</p>
        <span>Encontre prestadores de transporte e solicite fretes em um só lugar.</span>
      </div>
      <span className="pt-auth-geometry pt-auth-geometry-one" aria-hidden="true" />
      <span className="pt-auth-geometry pt-auth-geometry-two" aria-hidden="true" />
    </aside>
    <div className="pt-auth-right">
      <section className="pt-auth-content">{children}</section>
      <footer className="pt-auth-footer">Fretes de pessoas e encomendas · Protótipo acadêmico · Dados fictícios</footer>
    </div>
  </main>
}

function SignIn({ variant }: { variant: string }) {
  if (variant === 'recuperacao' || variant === 'redefinicao') {
    const recovery = variant === 'recuperacao'
    return <AuthLayout>
      <PageIntro title={recovery ? 'Recuperar senha' : 'Redefinir senha'}
        description={recovery ? 'Informe o e-mail cadastrado na sua conta MUV.' : 'Escolha uma nova senha para acessar sua conta.'} />
      <div className="pt-form">
        {recovery ? <Input label="E-mail" type="email" placeholder="voce@exemplo.com" required /> : <>
          <PasswordInput label="Nova senha" required helperText="Pelo menos oito caracteres, com uma letra e um número." />
          <PasswordInput label="Confirmar nova senha" required />
        </>}
        <Button fullWidth>{recovery ? 'Enviar instruções' : 'Redefinir senha'}</Button>
      </div>
      <a className="pt-text-link" href="?modelo=autenticacao">Voltar ao login</a>
    </AuthLayout>
  }
  return <AuthLayout>
    <PageIntro title="Entrar no MUV" description="Acesse sua conta para acompanhar seus fretes e atuações." />
    <div className="pt-form">
      {variant === 'erro' && <Alert role="alert" variant="danger">E-mail ou senha inválidos.</Alert>}
      <Input label="E-mail" type="email" placeholder="voce@exemplo.com" defaultValue={variant === 'erro' ? 'lia@exemplo.invalid' : ''} />
      <PasswordInput label="Senha" />
      <a className="pt-text-link" href="?modelo=autenticacao&estado=recuperacao">Esqueci minha senha</a>
      <Button fullWidth>Entrar</Button>
    </div>
    <div className="pt-account-note"><p>Ainda não tem conta?</p>
      <a className="pt-secondary-link pt-create-account" href="?modelo=cadastro">Criar conta</a>
    </div>
  </AuthLayout>
}

function PersonalRegistration() {
  return <AuthLayout>
      <PageIntro title="Criar sua conta" description="Preencha seus dados para começar." />
      <div className="pt-form pt-register-card">
        <RegistrationSteps step={1} />
        <div className="pt-register-section">
          <CardHeading title="Dados pessoais" icon={UserRound} />
          <Input label="Nome completo" required defaultValue={customer} />
          <div className="pt-fields">
            <Input label="CPF" inputMode="numeric" required placeholder="000.000.000-00" />
            <Input label="Telefone" type="tel" required placeholder="(85) 90000-0000" />
          </div>
          <Input label="E-mail" type="email" required placeholder="lia@exemplo.invalid" />
          <div className="pt-fields">
            <PasswordInput label="Senha" required helperText="Pelo menos oito caracteres, com uma letra e um número." />
            <PasswordInput label="Confirmar senha" required />
          </div>
        </div>
        <div className="pt-register-actions"><Button>Continuar</Button></div>
      </div>
  </AuthLayout>
}

function RegistrationPreviewShell({ page, children, compact = false }: {
  page: 'profile' | 'confirmation' | 'professional'
  children: ReactNode
  compact?: boolean
}) {
  return <div className="pt-page pt-entry">
    <header className="pt-entry-header"><div className="pt-wrap"><Logo variant="inverse" /></div></header>
    <main className={`pt-wrap pt-entry-main pt-entry-${page}${compact ? ' pt-entry-driver' : ''}`}>{children}</main>
    <footer className="pt-entry-footer">Protótipo acadêmico · Dados fictícios</footer>
  </div>
}

const confirmationVariants: Record<string, string> = {
  requestFreight: 'sucesso',
  autonomous: 'sucesso-autonomo',
  company: 'sucesso-empresa',
  linkedDriver: 'sucesso-motorista',
}

const confirmationInstructions: Record<string, string> = {
  requestFreight: 'Acesse sua conta para solicitar e acompanhar fretes.',
  autonomous: 'Acesse sua conta para concluir o cadastro profissional de prestador autônomo.',
  company: 'Acesse sua conta para concluir o cadastro empresarial.',
  linkedDriver: 'Acesse sua conta para concluir o cadastro profissional de motorista vinculado.',
}

function ConfirmationPreview({ profile }: { profile: typeof initialProfileOptions[number] }) {
  return <RegistrationPreviewShell page="confirmation">
    <div className="pt-confirmation-mark"><Check size={36} aria-hidden="true" /></div>
    <PageIntro title="Sua conta foi criada" description="Entre no MUV para continuar com seu perfil inicial." />
    <section className="pt-entry-next" aria-label="Próximo passo">
      <CardHeading title={profile.label} icon={profile.icon} />
      <p>{confirmationInstructions[profile.value]}</p>
      {profile.value !== 'requestFreight' && <p>A criação da conta não concede autorização para prestar serviços.</p>}
    </section>
    <a className="pt-primary-link pt-confirmation-action" href="?modelo=autenticacao">Acessar minha conta</a>
  </RegistrationPreviewShell>
}

function ProfileRegistration() {
  const [profile, setProfile] = useState('')
  const [accepted, setAccepted] = useState(false)
  return <RegistrationPreviewShell page="profile">
    <RegistrationSteps step={2} />
    <PageIntro title="Como deseja usar o MUV?" description="Escolha seu perfil inicial. Você poderá adicionar outras atuações na mesma conta." />
    <div className="pt-form">
      <RadioGroup className="pt-entry-options" name="initial-profile" label="Perfil inicial"
        variant="card" orientation="horizontal" options={initialProfileOptions} value={profile} onChange={setProfile} required />
      <div className="pt-register-consent">
        <Checkbox label="Aceito os termos de uso e a política de privacidade." required
          checked={accepted} onChange={(event) => setAccepted(event.target.checked)} />
      </div>
      <div className="pt-register-actions">
        <a className="pt-secondary-link" href="?modelo=cadastro">Voltar</a>
        {profile && accepted
          ? <a className="pt-primary-link" href={`?modelo=cadastro&estado=${confirmationVariants[profile]}`}>Criar conta</a>
          : <Button disabled>Criar conta</Button>}
      </div>
    </div>
  </RegistrationPreviewShell>
}

const registrationProfiles = {
  autonomo: { title: 'Cadastro de prestador autônomo', profile: 'Prestador autônomo', editTitle: 'Editar cadastro de prestador autônomo', action: 'Cadastrar prestador' },
  empresa: { title: 'Cadastro da empresa', profile: 'Empresa', editTitle: 'Editar cadastro da empresa', action: 'Cadastrar empresa' },
  motorista: { title: 'Cadastro profissional do motorista', profile: 'Motorista vinculado', editTitle: 'Editar cadastro profissional do motorista', action: 'Cadastrar perfil profissional' },
}

function CompanyRegistrationFields({ editing }: { editing: boolean }) {
  return <>
    <section className="pt-register-section">
      <CardHeading title="Identificação da empresa" icon={Building2} />
      <div className="pt-register-company-id">
        <Input label="CNPJ" defaultValue={editing ? '00.000.000/0000-00' : undefined} readOnly={editing} required />
        <Input label="Razão social" defaultValue={editing ? 'Via Norte Ltda.' : undefined} required />
        <Input label="Nome fantasia" defaultValue={editing ? 'Via Norte' : undefined} />
      </div>
    </section>
    <section className="pt-register-section">
      <CardHeading title="Contato comercial" icon={Mail} />
      <div className="pt-register-contact">
        <Input label="Telefone comercial" defaultValue={editing ? '(85) 90000-0000' : undefined} type="tel" required />
        <Input label="E-mail comercial" defaultValue={editing ? 'oi@vianorte.invalid' : undefined} type="email" required />
      </div>
    </section>
    <section className="pt-register-section">
      <CardHeading title="Endereço cadastral" icon={MapPin} meta="As regiões de atendimento são configuradas no perfil operacional." />
      <div className="pt-register-address">
        <Input label="CEP" defaultValue={editing ? '60000-000' : undefined} inputMode="numeric" required />
        <Input label="Logradouro" defaultValue={editing ? 'Rua das Rotas' : undefined} required />
        <Input label="Número" defaultValue={editing ? '150' : undefined} required />
        <Input label="Complemento" defaultValue={editing ? 'Sala 2' : undefined} />
        <Input label="Bairro" defaultValue={editing ? 'Centro' : undefined} required />
        <Input label="Município" defaultValue={editing ? 'Fortaleza' : undefined} required />
        <Select label="UF" required defaultValue={editing ? 'CE' : ''}><option value="">Selecione</option>
          {brazilianStates.map((state) => <option key={state}>{state}</option>)}
        </Select>
      </div>
    </section>
  </>
}

function ProfessionalRegistration({ variant, editing }: { variant: keyof typeof registrationProfiles; editing: boolean }) {
  const info = registrationProfiles[variant]
  const company = variant === 'empresa'
  const [draft, setDraft] = useState<DriverProfessionalInput>(() => editing
    ? { cnhNumber: '00000000000', cnhCategory: 'B', cnhExpiresAt: '14/12/2029', hasEar: true }
    : emptyDriverProfessional)
  const [modalities, setModalities] = useState<string[]>(editing ? ['PESSOA', 'ENCOMENDA'] : [])
  return <RegistrationPreviewShell page="professional" compact={variant === 'motorista'}>
    <PageIntro title={editing ? info.editTitle : info.title} description={company ? 'Informe os dados cadastrais da organização.' : 'Informe os dados da sua habilitação profissional.'} />
    <div className="pt-register-record">
      <ProfessionalIdentity name={customer} role={company ? 'Conta responsável pela empresa' : info.profile} />
      {company ? <CompanyRegistrationFields editing={editing} /> : <section className="pt-register-section pt-register-license">
        <CardHeading title="Habilitação profissional" icon={IdCard} />
        <DriverProfessionalFields draft={draft} errors={{}} processing={false} previewDateFormat
          earLabel="Exerce atividade remunerada (EAR)?"
          change={(field, value) => setDraft((current) => ({ ...current, [field]: value }))} />
      </section>}
      {variant !== 'motorista' && <section className="pt-register-section">
        <PreviewModalityFields value={modalities} disabled={false} onChange={setModalities} />
      </section>}
      {company && <section className="pt-register-section">
        <CardHeading title="Responsável pela empresa" icon={ShieldCheck} />
        <Checkbox required defaultChecked={editing} label="Declaro ser responsável pela organização neste protótipo." description="A declaração é simulada." />
      </section>}
      {variant === 'motorista' && <DriverRegistrationGuidance />}
      <div className="pt-register-actions">
        <Button variant="outline">Cancelar</Button><Button>{editing ? 'Salvar alterações' : info.action}</Button>
      </div>
    </div>
  </RegistrationPreviewShell>
}

function Registration({ variant }: { variant: string }) {
  const profile = initialProfileOptions.find(({ value }) => confirmationVariants[value] === variant)
  if (profile) return <ConfirmationPreview profile={profile} />
  const profession = variant.replace(/-edicao$/, '')
  if (profession === 'autonomo' || profession === 'empresa' || profession === 'motorista') {
    return <ProfessionalRegistration variant={profession} editing={variant.endsWith('-edicao')} />
  }
  return variant === 'perfil' ? <ProfileRegistration /> : <PersonalRegistration />
}

const modalities = [
  { value: 'pessoas', label: 'Pessoas', description: 'Transporte de passageiros com origem e destino definidos.', icon: UsersRound },
  { value: 'encomendas', label: 'Encomendas', description: 'Coleta e entrega de volumes com veículo compatível.', icon: Package },
]

const vehicleOptions = [
  { value: 'car', label: vehicleTypes.CAR, description: 'Transporte de passageiros.', icon: Car },
  { value: 'van', label: vehicleTypes.VAN, description: 'Transporte de grupos de passageiros.', icon: UsersRound },
  { value: 'cargo-van', label: vehicleTypes.CARGO_VAN, description: 'Transporte de volumes em compartimento de carga.', icon: Package },
  { value: 'truck', label: vehicleTypes.TRUCK, description: 'Transporte de volumes em veículo de carga.', icon: Truck },
]

const selectionExamples = {
  modalidade: { title: 'O que vamos transportar?', description: 'Escolha a modalidade do frete para continuar.', label: 'Modalidade do frete', options: modalities },
  perfil: { title: 'Como deseja usar o MUV?', description: 'Escolha o perfil inicial da sua conta.', label: 'Perfil inicial', options: initialProfileOptions },
  veiculo: { title: 'Qual é a categoria do veículo?', description: 'Escolha a categoria correspondente ao veículo.', label: 'Categoria de veículo', options: vehicleOptions },
}

function Selection({ variant }: { variant: string }) {
  const kind = variant === 'perfil' || variant === 'veiculo' ? variant : 'modalidade'
  const example = selectionExamples[kind]
  const [value, setValue] = useState(variant === 'selecionado' ? 'encomendas' : '')
  return <div className="pt-page pt-selection"><Header profile="Cliente" />
    <main className="pt-wrap pt-section-stack">
      <PageIntro title={example.title} description={example.description} />
      <Card padding="lg" className="pt-form pt-choice-card">
        <RadioGroup className={'pt-options pt-options-' + kind} name={kind} label={example.label} options={example.options}
          value={value} onChange={setValue} variant="card" orientation="horizontal" required />
        <ActionRow><Button variant="outline" leftIcon={<ArrowLeft size={17} />}>Voltar</Button>
          <Button disabled={!value}>Continuar</Button></ActionRow>
      </Card>
    </main><Footer />
  </div>
}

function SelectionPreview({ variant }: { variant: string }) {
  if (variant === 'atuacao' || variant === 'atuacao-dialogo') return <ActingTemplate dialog={variant === 'atuacao-dialogo'} />
  return <Selection variant={variant} />
}

const dashboards = {
  padrao: { profile: 'Cliente', title: 'Olá, Lia!', description: 'Acompanhe suas solicitações e os próximos fretes.', action: 'Solicitar frete' },
  autonomo: { profile: 'Prestador autônomo', title: 'Seus fretes', description: 'Responda às solicitações recebidas e acompanhe suas saídas.', action: 'Ver solicitações' },
  empresa: { profile: 'Empresa', title: 'Operação de fretes', description: 'Acompanhe as próximas saídas e as designações da empresa.', action: 'Ver fretes contratados' },
  motorista: { profile: 'Motorista vinculado', title: 'Meus fretes designados', description: 'Consulte os fretes atribuídos no vínculo ativo.', action: 'Ver fretes designados' },
  admin: { profile: 'Administrador', title: 'Análises pendentes', description: 'Acompanhe autorizações por modalidade e contestações.', action: 'Ver autorizações' },
}

function Metrics({ items }: { items: { title: string; icon: typeof Truck; value: number }[] }) {
  return <div className="pt-indicators">{items.map((item) => <IndicatorCard key={item.title} {...item} />)}</div>
}

const providerMetrics = [
  { title: 'Solicitações aguardando resposta', icon: ClipboardList, value: 2 },
  { title: 'Fretes ativos', icon: Truck, value: 1 },
  { title: 'Designações pendentes', icon: IdCard, value: 1 },
]

function DashboardBody({ audience }: { audience: keyof typeof dashboards }) {
  switch (audience) {
    case 'admin':
      return <>
        <Metrics items={[
          { title: 'Autorizações pendentes', icon: ShieldCheck, value: 2 },
          { title: 'Contestações pendentes', icon: ClipboardList, value: 1 },
        ]} />
        <section className="pt-split" aria-label="Registros recentes">
          <Card className="pt-form">
            <CardHeading title="Autorizações por modalidade" icon={ShieldCheck} />
            <dl className="pt-facts"><CardFact label="Empresa">Via Norte Transportes</CardFact><CardFact label="Modalidade">Encomendas</CardFact></dl>
            <p className="pt-muted">AUT-018 · Recebida hoje, 08h40</p>
          </Card>
          <Card className="pt-form">
            <CardHeading title="Contestações" icon={ClipboardList} />
            <p>Frete F-1982</p><p className="pt-muted">Recebida ontem, 14h20</p>
          </Card>
        </section>
      </>
    case 'empresa':
      return <>
        <Card className="pt-form pt-operations-band">
          <CardHeading title="Designação pendente" icon={IdCard} meta={freightTitle + ' · F-2048'}
            status={<Badge variant="warning">{operation.AGUARDANDO_DESIGNACAO}</Badge>} />
          <div className="pt-split"><RouteNames /><p className="pt-muted">{date}</p></div>
        </Card>
        <Metrics items={providerMetrics} />
        <Card><CardHeading title="Solicitação recebida" icon={ClipboardList} meta="SOL-2031 · Transporte de pessoas" /></Card>
      </>
    case 'motorista':
      return <div className="pt-split pt-driver">
        <section className="pt-section-stack pt-compact">
          <Card className="pt-form pt-trip-summary">
            <CardHeading title="Próximo frete designado" icon={CalendarDays} meta={'F-2048 · ' + date}
              status={<Badge variant="info">{operation.PRONTO_INICIO}</Badge>} />
            <CardRoute {...cities} />
          </Card>
          <Card><CardHeading title={operation.CONCLUIDO} icon={Check} meta="F-1982 · 5 de dezembro" /></Card>
        </section>
        <Metrics items={[
          { title: 'Fretes designados', icon: Truck, value: 2 },
          { title: 'Fretes em execução', icon: Route, value: 0 },
          { title: 'Fretes interrompidos', icon: Clock3, value: 0 },
        ]} />
      </div>
    case 'autonomo':
      return <>
        <div className="pt-split">
          <Card className="pt-form pt-operations-band">
            <CardHeading title="Solicitação recebida" icon={UsersRound} meta="SOL-2031 · Transporte de pessoas"
              status={<Badge variant="warning">{commercial.awaitingProviderResponse}</Badge>} />
            <RouteNames destination="Caucaia, CE" />
            <p className="pt-muted">17 de dezembro · 15h</p>
          </Card>
          <Card className="pt-form">
            <CardHeading title="Próxima saída" icon={CalendarDays} meta="F-2052 · Transporte de pessoas" />
            <RouteNames />
            <Badge variant="info">{operation.PRONTO_INICIO}</Badge>
          </Card>
        </div>
        <Metrics items={providerMetrics.map((item) => item.title === 'Designações pendentes' ? { ...item, value: 0 } : item)} />
      </>
    default:
      return <>
        <section className="pt-dashboard-hero" aria-label="Próximo frete">
          <div className="pt-dashboard-feature">
            <p className="pt-item-meta"><CalendarDays size={18} aria-hidden="true" />Próximo frete</p>
            <h2>{freightTitle}</h2>
            <RouteNames />
          </div>
          <div className="pt-dashboard-trip">
            <Badge variant="info">{operation.PRONTO_INICIO}</Badge>
            <strong>{date}</strong><p>F-2048 · Via Norte Transportes</p>
          </div>
        </section>
        <Metrics items={[
          { title: 'Solicitações', icon: ClipboardList, value: 3 },
          { title: 'Fretes ativos', icon: Truck, value: 1 },
          { title: 'Fretes concluídos', icon: Check, value: 1 },
        ]} />
        <section id="atividade" className="pt-section-stack pt-compact">
          <h2>Atividade recente</h2>
          <Card><CardHeading title="Solicitação enviada" icon={Clock3} meta="SOL-2031 · Hoje, 08h40"
            status={<Badge variant="warning">{commercial.awaitingProviderResponse}</Badge>} /></Card>
        </section>
      </>
  }
}

function Dashboard({ variant }: { variant: string }) {
  const audience = Object.hasOwn(dashboards, variant) ? variant as keyof typeof dashboards : 'padrao'
  const info = dashboards[audience]
  return <div className="pt-page"><Header profile={info.profile} links={<a href="#visao-geral" aria-current="page">Visão geral</a>} />
    <main id="visao-geral" className="pt-wrap pt-section-stack">
      <PageIntro title={info.title} description={info.description}>
        <Button leftIcon={audience === 'padrao' ? <Plus size={18} /> : undefined}>{info.action}</Button>
      </PageIntro>
      <DashboardBody audience={audience} />
    </main><Footer />
  </div>
}

const freights = [
  { id: 'F-2048', status: operation.PRONTO_INICIO, tone: 'info', title: freightTitle, ...cities, day: date, price: amount, icon: Package },
  { id: 'F-1982', status: operation.CONCLUIDO, tone: 'success', title: freightTitle, origin: 'Maracanaú, CE', destination: 'Fortaleza, CE', day: '5 de dezembro · 11h', price: 'R$ 98,00', icon: Package },
] as const

const requests = [
  { id: 'SOL-2031', status: commercial.awaitingProviderResponse, tone: 'warning', title: 'Transporte de pessoas', origin: 'Fortaleza, CE', destination: 'Caucaia, CE', day: '17 de dezembro · 15h', price: 'R$ 126,00', icon: UsersRound },
] as const

function Listing({ variant }: { variant: string }) {
  const isCommercial = variant === 'solicitacoes'
  const title = isCommercial ? 'Minhas solicitações' : 'Meus fretes'
  const items = isCommercial ? requests : freights
  const priceLabel = isCommercial ? 'Valor base estimado' : 'Valor vigente'
  const statusOptions = Object.values(isCommercial ? commercial : operation)
  return <div className="pt-page"><Header profile="Cliente" links={<a href="#fretes" aria-current="page">{title}</a>} />
    <main id="fretes" className="pt-wrap pt-section-stack">
      <PageIntro title={title} description={isCommercial ? 'Acompanhe as solicitações enviadas aos prestadores.' : 'Acompanhe a situação dos fretes contratados.'}>
        <Button leftIcon={<Plus size={18} />}>Solicitar frete</Button>
      </PageIntro>
      <nav className="pt-list-nav" aria-label="Tipo de registro">
        <a href="?modelo=listagem" aria-current={isCommercial ? undefined : 'page'}>Fretes contratados</a>
        <a href="?modelo=listagem&estado=solicitacoes" aria-current={isCommercial ? 'page' : undefined}>Solicitações</a>
      </nav>
      <Card className="pt-filters">
        <Input label={isCommercial ? 'Buscar solicitação' : 'Buscar frete'} type="search" placeholder="Código, origem ou destino" />
        <details className="pt-filter-options" open={window.matchMedia('(min-width: 1000px)').matches}>
          <summary><SlidersHorizontal size={17} aria-hidden="true" />Filtros{variant === 'vazio' && ' (1)'}</summary>
          <div className="pt-filter-fields">
            <Select label="Situação" defaultValue={variant === 'vazio' ? operation.CANCELADO : ''}>
              <option value="">Todas</option>{statusOptions.map((status) => <option key={status}>{status}</option>)}
            </Select>
            <Select label="Modalidade"><option>Todas</option><option>Encomendas</option><option>Pessoas</option></Select>
            <Button variant="outline" leftIcon={<Search size={17} />}>Aplicar filtros</Button>
          </div>
        </details>
      </Card>
      {variant === 'vazio' ? <EmptyState title="Nenhum frete encontrado" description="Altere os filtros para consultar outros fretes." /> : <>
        <p className="pt-muted">{isCommercial ? '1 solicitação encontrada' : '2 fretes encontrados'}</p>
        {variant === 'tabela' ? <Card padding="none" className="pt-table-card">
          <div className="pt-table-scroll" tabIndex={0} role="region" aria-label="Tabela de fretes contratados, com rolagem horizontal em telas estreitas">
            <p className="pt-table-hint pt-muted">Deslize a tabela para ver todas as colunas.</p>
            <DataTable caption="Fretes contratados" columns={['Frete', 'Percurso', 'Situação', 'Valor vigente', 'Ações']}
              rows={freights.map((item) => ({
                id: item.id,
                cells: [
                  <>{item.id}<span>{item.day}</span></>,
                  <RouteNames origin={item.origin} destination={item.destination} />,
                  <Badge variant={item.tone}>{item.status}</Badge>,
                  <CardAmount>{item.price}</CardAmount>,
                  <Button variant="ghost" size="sm">Ver detalhes</Button>,
                ],
              }))} />
          </div>
        </Card> : <ul className="pt-result-list">{items.map((item) => <li key={item.id}>
          <Card className="pt-result"><div className="pt-result-main">
            <CardHeading title={item.title} icon={item.icon} meta={item.id + ' · ' + item.day} status={<Badge variant={item.tone}>{item.status}</Badge>} />
            <RouteNames origin={item.origin} destination={item.destination} />
            {isCommercial && <p className="pt-muted">Disponibilidade não verificada.</p>}
          </div>
          <div className="pt-result-actions"><div><p className="pt-muted">{priceLabel}</p><CardAmount>{item.price}</CardAmount></div>
            <Button size="sm" variant="ghost" rightIcon={<ChevronRight size={17} />}>Ver detalhes</Button></div></Card>
        </li>)}</ul>}
      </>}
    </main><Footer />
  </div>
}

function Detail({ variant }: { variant: string }) {
  const completed = variant === 'concluido'
  return <div className="pt-page"><Header profile="Cliente" links={<a href={location.pathname + '?modelo=listagem'}>Meus fretes</a>} />
    <main className="pt-wrap pt-section-stack">
      <a className="pt-text-link" href={location.pathname + '?modelo=listagem'}><ArrowLeft size={17} aria-hidden="true" />Voltar aos fretes</a>
      <PageIntro title={freightTitle} description="Frete F-2048 · Encomendas"><Badge variant={completed ? 'success' : 'info'}>{completed ? operation.CONCLUIDO : operation.PRONTO_INICIO}</Badge></PageIntro>
      <Card padding="lg" className="pt-detail-route">
        <CardHeading title="Percurso" icon={Route} meta={date} />
        <CardRoute {...cities} />
      </Card>
      <div className="pt-split pt-detail-split">
        <aside><Card className="pt-form pt-detail-summary"><CardHeading title="Prestador contratado" icon={Building2} meta="Empresa" />
          <strong>Via Norte Transportes</strong>
          <div className="pt-summary-total"><span>Valor vigente</span><CardAmount>{amount}</CardAmount></div>
          <dl><CardFact label="Valor original contratado">{amount}</CardFact></dl>
          <Button variant="outline" fullWidth>{completed ? 'Avaliar frete' : 'Ver condições'}</Button>
        </Card></aside>
        <section className="pt-section-stack pt-compact">
          <Card className="pt-form"><CardHeading title="Detalhes da encomenda" icon={Package} /><dl className="pt-facts">
            <CardFact label="Conteúdo">Caixas de livros</CardFact><CardFact label="Volumes">3 caixas</CardFact>
            <CardFact label="Peso total">24 kg</CardFact>
          </dl></Card>
          <Card className="pt-form"><CardHeading title="Acompanhamento" icon={Clock3} />
            <ol className="pt-timeline">
              {completed && <li><strong>Entrega concluída</strong><span>14 de dezembro · 10h10</span></li>}
              <li><strong>Contratação confirmada</strong><span>10 de dezembro · 14h20</span></li>
              <li><strong>Solicitação enviada</strong><span>10 de dezembro · 09h45</span></li>
            </ol>
          </Card>
        </section>

      </div>
    </main><Footer />
  </div>
}

function Journey({ variant }: { variant: string }) {
  const review = variant === 'revisao'
  return <div className="pt-page"><Header profile="Cliente" />
    <main className="pt-wrap pt-journey pt-section-stack">
      <PageIntro title="Solicitar frete" description="Informe o percurso e os detalhes da encomenda." />
      <Card className="pt-journey-progress">
        <StepIndicator label="Etapas da solicitação" current={review ? 3 : 2} labels={['Percurso', 'Detalhes', 'Revisão']} />
      </Card>
      <div className="pt-split">
        <Card padding="lg" className="pt-form">
          <CardHeading title={review ? 'Revise os detalhes' : 'O que será transportado?'} icon={Package}
            meta={review ? 'Confira os dados da encomenda antes de continuar.' : 'Informe quantidade, peso e volume totais da encomenda.'} />
          {review ? <dl className="pt-facts"><CardFact label="Conteúdo">Caixas de livros</CardFact><CardFact label="Volumes">3 caixas</CardFact><CardFact label="Peso total">24 kg</CardFact><CardFact label="Volume total">0,12 m³</CardFact></dl> : <>
            <Textarea label="Descrição da encomenda" defaultValue="Caixas de livros" />
            <div className="pt-fields"><Input label="Quantidade de volumes" type="number" defaultValue="3" /><Input label="Peso total (kg)" type="number" defaultValue="24" /></div>
            <Input label="Volume total (m³)" placeholder="Ex. 0,12" />
            <Checkbox label="Confirmo que se trata de um serviço comum." defaultChecked />
          </>}
          <ActionRow><Button variant="outline" leftIcon={<ArrowLeft size={17} />}>Voltar</Button>
            <Button>{review ? 'Confirmar dados' : 'Revisar dados'}</Button></ActionRow>
        </Card>
        <aside><Card className="pt-form pt-trip-summary">
          <CardHeading title="Seu percurso" icon={MapPin} /><CardRoute {...cities} />
          <dl className="pt-facts"><CardFact label="Data e horário">{date}</CardFact><CardFact label="Modalidade">Encomendas</CardFact></dl>
        </Card></aside>
      </div>
    </main><Footer />
  </div>
}

const publicLinks = <><a href="#modalidades">Modalidades</a><a href="#como-funciona">Como funciona</a></>

function Institutional() {
  return <div className="pt-page pt-institutional"><Header links={publicLinks} action={<a className="pt-header-action" href="?modelo=autenticacao">Entrar</a>} />
    <main>
      <section className="pt-public-hero pt-wrap">
        <div className="pt-public-copy">
          <h1>Fretes de pessoas e encomendas</h1>
          <p>Encontre prestadores para o seu trajeto, consulte estimativas e acompanhe o frete pelo MUV.</p>
          <div className="pt-actions">
            <a className="pt-hero-action" href="?modelo=selecao">Solicitar frete</a>
            <a className="pt-header-action" href="?modelo=cadastro&estado=perfil">Oferecer serviços</a>
          </div>
        </div>
        <div className="pt-hero-gallery">
          <figure><img src={passengerPhoto} alt="Cena ilustrativa de viajantes embarcando em uma van" /><figcaption><UsersRound size={20} aria-hidden="true" />Pessoas</figcaption></figure>
          <figure><img src={freightPhoto} alt="Cena ilustrativa de um veículo de coleta de encomendas" /><figcaption><Package size={20} aria-hidden="true" />Encomendas</figcaption></figure>
        </div>
      </section>
      <section id="modalidades" className="pt-public-section"><div className="pt-wrap pt-section-stack pt-compact">
        <h2>O que você pode transportar</h2>
        <div className="pt-public-modalities">{modalities.map(({ value, label, description, icon }) =>
          <Card key={value} padding="lg"><CardHeading title={label} icon={icon} meta={description} /></Card>)}</div>
      </div></section>
      <section id="como-funciona" className="pt-wrap pt-section-stack pt-public-steps">
        <h2>Como funciona</h2>
        <ol>{[
          ['Informe o trajeto', 'Preencha origem, destino e data do frete.'],
          ['Escolha um prestador', 'Consulte estimativas e envie a solicitação ao prestador escolhido.'],
          ['Acompanhe o frete', 'Consulte o andamento após confirmar a contratação.'],
        ].map(([title, description], index) => <li key={title}><span aria-hidden="true">{index + 1}</span><div><h3>{title}</h3><p>{description}</p></div></li>)}</ol>
      </section>
    </main><Footer />
  </div>
}

const examples = {
  autenticacao: SignIn, cadastro: Registration, selecao: SelectionPreview, conta: AccountTemplates, painel: Dashboard,
  listagem: Listing, detalhamento: Detail, jornada: Journey, institucional: Institutional,
}

export default function PageTemplatePreview() {
  const params = new URLSearchParams(window.location.search)
  const model = params.get('modelo')
  const variant = params.get('estado') ?? 'padrao'
  if (!model || !Object.hasOwn(examples, model)) return <main className="pt-wrap pt-section-stack">
    <EmptyState title="Modelo indisponível" description="Escolha um modelo no catálogo de Page Templates." />
    <a className="pt-text-link" href="/dev/design-system/page-templates">Voltar ao catálogo</a>
  </main>
  const Example = examples[model as keyof typeof examples]
  return <Example variant={variant} />
}
