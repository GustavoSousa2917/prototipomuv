import {
  ArrowLeft, ArrowRight, Bell, Building2, CalendarDays, Check, ChevronRight, Clock3,
  ClipboardList, MapPin, Menu, Package, Plus, Route, Search, ShieldCheck, Truck, UsersRound, Car, IdCard, UserRound, Mail, SlidersHorizontal,
} from 'lucide-react'
import { useState } from 'react'
import type { ReactNode } from 'react'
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
import IntendedModalityFields from '../../../components/forms/IntendedModalityFields'
import { emptyDriverProfessional } from '../../../domain/driverProfessional'
import type { DriverProfessionalInput } from '../../../domain/driverProfessional'
import { freightOperationalStatusLabels as operation, freightRequestStatusLabels as commercial } from '../../../domain/freightRequest'
import { brazilianStates } from '../../../domain/organization'
import { vehicleTypes } from '../../../domain/vehicle'
import passengerPhoto from './passenger-photo.webp'
import freightPhoto from './freight-photo.webp'
import './pageTemplates.css'
import './registrationTemplates.css'

const customer = 'Lia Santos'
const cities = { origin: 'Fortaleza, CE', destination: 'Aquiraz, CE' }
const date = '14 de dezembro · 09h'
const freightTitle = 'Entrega de encomendas'
const amount = 'R$ 184,00'

function PageIntro({ title, description, children }: { title: string; description?: string; children?: ReactNode }) {
  return <header className="pt-intro">
    <div><h1>{title}</h1>{description && <p>{description}</p>}</div>
    {children}
  </header>
}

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
  return <div className="pt-page pt-auth"><Header />
    <main className="pt-wrap pt-auth-grid">
      <aside className="pt-auth-visual">
        <img src={freightPhoto} alt="" />
        <div><p>Fretes de pessoas e encomendas.</p><span>Solicite, ofereça e acompanhe fretes em uma única conta MUV.</span></div>
      </aside>
      <section className="pt-auth-content">{children}</section>
    </main>
    <Footer />
  </div>
}

function SignIn({ variant }: { variant: string }) {
  if (variant === 'recuperacao' || variant === 'redefinicao') {
    const recovery = variant === 'recuperacao'
    return <AuthLayout>
      <PageIntro title={recovery ? 'Recuperar senha' : 'Redefinir senha'}
        description={recovery ? 'Informe o e-mail cadastrado na sua conta MUV.' : 'Escolha uma nova senha para acessar sua conta.'} />
      <Card className="pt-form">
        {recovery ? <Input label="E-mail" type="email" placeholder="voce@exemplo.com" required /> : <>
          <PasswordInput label="Nova senha" required helperText="Pelo menos oito caracteres, com uma letra e um número." />
          <PasswordInput label="Confirmar nova senha" required />
        </>}
        <Button fullWidth>{recovery ? 'Enviar instruções' : 'Redefinir senha'}</Button>
      </Card>
      <a className="pt-text-link" href="?modelo=autenticacao">Voltar ao login</a>
    </AuthLayout>
  }
  return <AuthLayout>
    <PageIntro title="Entrar no MUV" description="Acesse sua conta para acompanhar seus fretes e atuações." />
    <Card className="pt-form">
      {variant === 'erro' && <Alert role="alert" variant="danger">E-mail ou senha inválidos.</Alert>}
      <Input label="E-mail" type="email" placeholder="voce@exemplo.com" defaultValue={variant === 'erro' ? 'lia@exemplo.invalid' : ''} />
      <PasswordInput label="Senha" placeholder="Digite sua senha" />
      <a className="pt-text-link" href="?modelo=autenticacao&estado=recuperacao">Esqueci minha senha</a>
      <Button fullWidth>Entrar</Button>
    </Card>
    <p className="pt-account-note">Ainda não tem conta? <a className="pt-text-link" href="?modelo=cadastro">Criar conta</a></p>
  </AuthLayout>
}

const registrationSteps = ['Seus dados', 'Perfil inicial'] as const

function RegistrationLayout({ children, className }: { children: ReactNode; className: string }) {
  return <div className="pt-page pt-registration">
    <Header />
    <main className={'pt-wrap pt-register-main ' + className}>{children}</main>
    <Footer />
  </div>
}

function PersonalRegistration() {
  return <RegistrationLayout className="pt-register-personal">
    <section className="pt-register-body">
      <PageIntro title="Criar sua conta" description="Preencha seus dados para começar." />
      <Card className="pt-form pt-register-card">
        <StepIndicator current={1} labels={registrationSteps} />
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
      </Card>
    </section>
    <aside className="pt-register-editorial" aria-label="Modalidades de frete no MUV">
      <div>
        <h2>Fretes de pessoas e encomendas</h2>
        <p>Uma conta para solicitar fretes ou oferecer serviços.</p>
      </div>
      <div className="pt-register-photos">
        <figure><img src={passengerPhoto} alt="" /><figcaption><UsersRound size={19} aria-hidden="true" />Pessoas</figcaption></figure>
        <figure><img src={freightPhoto} alt="" /><figcaption><Package size={19} aria-hidden="true" />Encomendas</figcaption></figure>
      </div>
    </aside>
  </RegistrationLayout>
}

function ProfileRegistration() {
  const [profile, setProfile] = useState('')
  const [accepted, setAccepted] = useState(false)
  return <RegistrationLayout className="pt-register-profile">
    <PageIntro title="Como deseja usar o MUV?" description="Escolha seu perfil inicial. Você poderá adicionar outras atuações na mesma conta." />
    <Card className="pt-form pt-register-card">
      <StepIndicator current={2} labels={registrationSteps} />
      <RadioGroup className="pt-options pt-register-choices" name="initial-profile" label="Perfil inicial"
        variant="card" orientation="horizontal" options={initialProfileOptions} value={profile} onChange={setProfile} required />
      <div className="pt-register-consent">
        <Checkbox label="Aceito os termos de uso e a política de privacidade." required
          checked={accepted} onChange={(event) => setAccepted(event.target.checked)} />
      </div>
      <div className="pt-register-actions">
        <Button variant="outline">Voltar</Button><Button disabled={!profile || !accepted}>Criar conta</Button>
      </div>
    </Card>
  </RegistrationLayout>
}

const confirmations = {
  sucesso: { profile: initialProfileOptions[0], next: 'Após entrar, acesse o painel do cliente para solicitar e acompanhar fretes.' },
  'sucesso-autonomo': { profile: initialProfileOptions[1], next: 'Após entrar, continue pelo cadastro de prestador autônomo.' },
  'sucesso-empresa': { profile: initialProfileOptions[2], next: 'Após entrar, continue pelo cadastro da empresa.' },
  'sucesso-motorista': { profile: initialProfileOptions[3], next: 'Após entrar, preencha seu cadastro profissional para receber convites de vínculo.' },
}

function RegistrationConfirmation({ variant }: { variant: keyof typeof confirmations }) {
  const { profile, next } = confirmations[variant]
  return <RegistrationLayout className="pt-register-confirmation">
    <Card className="pt-register-card pt-confirmation-card">
      <div className="pt-confirmation-mark"><Check size={38} strokeWidth={2.5} aria-hidden="true" /></div>
      <PageIntro title="Sua conta foi criada" description="Entre no MUV para continuar com seu perfil inicial." />
      <section className="pt-confirmation-next" aria-label="Próximo passo">
        <CardHeading title={profile.label} icon={profile.icon} />
        <p>{next}</p>
      </section>
      <a className="pt-hero-action pt-confirmation-action" href="?modelo=autenticacao">Acessar minha conta</a>
    </Card>
  </RegistrationLayout>
}

const registrationProfiles = {
  autonomo: { title: 'Cadastro de prestador autônomo', profile: 'Prestador autônomo', action: 'Cadastrar prestador' },
  empresa: { title: 'Cadastro da empresa', profile: 'Empresa', action: 'Cadastrar empresa' },
  motorista: { title: 'Cadastro profissional do motorista', profile: 'Motorista vinculado', action: 'Cadastrar perfil profissional' },
}

function CompanyRegistrationFields() {
  return <>
    <section className="pt-register-section">
      <CardHeading title="Identificação da empresa" icon={Building2} />
      <div className="pt-register-company-id">
        <Input label="CNPJ" required />
        <Input label="Razão social" required />
        <Input label="Nome fantasia" />
      </div>
    </section>
    <section className="pt-register-section">
      <CardHeading title="Contato comercial" icon={Mail} />
      <div className="pt-register-contact">
        <Input label="Telefone comercial" type="tel" required />
        <Input label="E-mail comercial" type="email" required />
      </div>
    </section>
    <section className="pt-register-section">
      <CardHeading title="Endereço cadastral" icon={MapPin} meta="As regiões de atendimento são configuradas no perfil operacional." />
      <div className="pt-register-address">
        <Input label="CEP" inputMode="numeric" required />
        <Input label="Logradouro" required />
        <Input label="Número" required />
        <Input label="Complemento" />
        <Input label="Bairro" required />
        <Input label="Município" required />
        <Select label="UF" required><option value="">Selecione</option>
          {brazilianStates.map((state) => <option key={state}>{state}</option>)}
        </Select>
      </div>
    </section>
  </>
}

function ProfessionalRegistration({ variant }: { variant: keyof typeof registrationProfiles }) {
  const info = registrationProfiles[variant]
  const company = variant === 'empresa'
  const [draft, setDraft] = useState<DriverProfessionalInput>(emptyDriverProfessional)
  const [modalities, setModalities] = useState<string[]>([])
  return <RegistrationLayout className={'pt-register-professional pt-register-' + variant}>
    <PageIntro title={info.title} description={company ? 'Informe os dados cadastrais da organização.' : 'Informe os dados da sua habilitação profissional.'} />
    <Card className="pt-register-card pt-register-record">
      <div className="pt-register-account">
        <Avatar name={customer} size="sm" />
        <div><strong>{customer}</strong><p>{company ? 'Conta responsável pela empresa' : info.profile}</p></div>
      </div>
      {company ? <CompanyRegistrationFields /> : <section className="pt-register-section pt-register-license">
        <CardHeading title="Habilitação profissional" icon={IdCard} />
        <DriverProfessionalFields draft={draft} errors={{}} processing={false}
          change={(field, value) => setDraft((current) => ({ ...current, [field]: value }))} />
      </section>}
      {variant !== 'motorista' && <section className={'pt-register-section' + (company ? '' : ' pt-register-modalities')}>
        <IntendedModalityFields value={modalities} disabled={false} onChange={setModalities} />
      </section>}
      {company && <section className="pt-register-section">
        <CardHeading title="Responsabilidade pela organização" icon={ShieldCheck} />
        <Checkbox required label="Declaro ser responsável pela organização neste protótipo." description="A declaração é simulada." />
      </section>}
      {variant === 'motorista' && <div className="pt-register-guidance">
        <ShieldCheck size={22} aria-hidden="true" />
        <p><strong>Vínculo e autorização</strong><br />O cadastro registra sua habilitação. O vínculo exige convite da empresa e seu aceite. A autorização por modalidade é vinculada ao prestador.</p>
      </div>}
      <div className="pt-register-actions">
        <Button variant="outline">Cancelar</Button><Button>{info.action}</Button>
      </div>
    </Card>
  </RegistrationLayout>
}

function Registration({ variant }: { variant: string }) {
  if (Object.hasOwn(confirmations, variant)) return <RegistrationConfirmation variant={variant as keyof typeof confirmations} />
  if (variant === 'autonomo' || variant === 'empresa' || variant === 'motorista') return <ProfessionalRegistration variant={variant} />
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

const actingOptions = [
  { ...initialProfileOptions[0], description: 'Acompanhe seus pedidos e fretes contratados.' },
  { ...initialProfileOptions[1], description: 'Consulte as solicitações e os fretes da sua atuação autônoma.' },
  { ...initialProfileOptions[2], description: 'Acompanhe a operação e as designações da empresa.' },
  { ...initialProfileOptions[3], description: 'Veja os fretes designados no vínculo ativo.' },
]

const selectionExamples = {
  modalidade: { title: 'O que vamos transportar?', description: 'Escolha a modalidade do frete para continuar.', label: 'Modalidade do frete', options: modalities },
  perfil: { title: 'Como deseja usar o MUV?', description: 'Escolha o perfil inicial da sua conta.', label: 'Perfil inicial', options: initialProfileOptions },
  veiculo: { title: 'Qual é a categoria do veículo?', description: 'Escolha a categoria correspondente ao veículo.', label: 'Categoria de veículo', options: vehicleOptions },
  atuacao: { title: 'Com qual atuação deseja continuar?', description: 'Escolha entre as atuações disponíveis nesta conta demonstrativa.', label: 'Atuação', options: actingOptions },
}

function Selection({ variant }: { variant: string }) {
  const kind = variant === 'perfil' || variant === 'veiculo' || variant === 'atuacao' ? variant : 'modalidade'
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
  autenticacao: SignIn, cadastro: Registration, selecao: Selection, painel: Dashboard,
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
