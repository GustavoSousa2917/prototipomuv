import {
  ArrowDown, ArrowLeft, ArrowRight, Bell, Building2, CalendarDays, Check, ChevronRight, Clock3,
  ClipboardList, MapPin, Menu, Package, Plus, Route, Search, ShieldCheck, Truck, UsersRound,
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
import Input from '../../../components/ui/Input'
import PasswordInput from '../../../components/ui/PasswordInput'
import RadioGroup from '../../../components/ui/RadioGroup'
import Select from '../../../components/ui/Select'
import Textarea from '../../../components/ui/Textarea'
import freightPhoto from './freight-photo.webp'
import './pageTemplates.css'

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
        !links && <span className="pt-muted">Ambiente demonstrativo</span>}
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
        <div><Truck size={25} aria-hidden="true" /><p>Fretes de pessoas<br />e encomendas.</p><span>Solicite, ofereça e acompanhe fretes em uma única conta MUV.</span></div>
      </aside>
      <section className="pt-auth-content">{children}</section>
    </main>
    <Footer />
  </div>
}

function SignIn({ variant }: { variant: string }) {
  return <AuthLayout>
    <PageIntro title="Entrar no MUV" description="Acesse sua conta para acompanhar seus fretes e atuações." />
    <Card className="pt-form">
      {variant === 'erro' && <Alert role="alert" variant="danger">E-mail ou senha inválidos.</Alert>}
      <Input label="E-mail" type="email" placeholder="voce@exemplo.com" defaultValue={variant === 'erro' ? 'lia@exemplo.invalid' : ''} />
      <PasswordInput label="Senha" placeholder="Digite sua senha" />
      <span className="pt-text-link">Esqueci minha senha</span>
      <Button fullWidth>Entrar</Button>
    </Card>
    <p className="pt-account-note">Ainda não tem conta? <strong>Criar conta</strong></p>
  </AuthLayout>
}

function Registration({ variant }: { variant: string }) {
  const [profile, setProfile] = useState('')
  const [accepted, setAccepted] = useState(false)
  if (variant === 'sucesso') return <AuthLayout>
    <PageIntro title="Cadastro realizado" description="Sua conta está pronta para acessar o MUV." />
    <Card className="pt-form">
      <Alert variant="success">Entre para continuar com seu perfil inicial.</Alert>
      <Button fullWidth>Ir para o login</Button>
    </Card>
  </AuthLayout>
  const profileStep = variant === 'perfil'
  return <AuthLayout>
    <PageIntro title="Criar sua conta" description="Informe seus dados e escolha como deseja usar o MUV." />
    <Card className="pt-form">
      <StepIndicator current={profileStep ? 2 : 1} labels={['Seus dados', 'Perfil inicial']} />
      {profileStep ? <>
        <h2>Como deseja utilizar o MUV?</h2>
        <RadioGroup name="initial-profile" label="Escolha seu perfil de atuação inicial." variant="card"
          orientation="horizontal" options={initialProfileOptions} value={profile} onChange={setProfile} />
        <p className="pt-muted">Você poderá adicionar outras atuações posteriormente, utilizando a mesma conta.</p>
        <Checkbox label="Aceito os termos de uso e a política de privacidade." required
          checked={accepted} onChange={(event) => setAccepted(event.target.checked)} />
        <ActionRow><Button variant="outline">Voltar</Button><Button disabled={!profile || !accepted}>Criar conta</Button></ActionRow>
      </> : <>
        <h2>Seus dados</h2>
        <Input label="Nome completo" defaultValue={customer} />
        <div className="pt-fields"><Input label="CPF" placeholder="000.000.000-00" /><Input label="Telefone" placeholder="(85) 90000-0000" /></div>
        <Input label="E-mail" type="email" placeholder="lia@exemplo.invalid" />
        <div className="pt-fields"><PasswordInput label="Senha" /><PasswordInput label="Confirmar senha" /></div>
        <Button fullWidth>Continuar</Button>
      </>}
    </Card>
  </AuthLayout>
}

const modalities = [
  { value: 'pessoas', label: 'Pessoas', description: 'Transporte de passageiros com origem e destino definidos.', icon: UsersRound },
  { value: 'encomendas', label: 'Encomendas', description: 'Coleta e entrega de volumes com veículo compatível.', icon: Package },
]

function Selection({ variant }: { variant: string }) {
  const [value, setValue] = useState(variant === 'selecionado' ? 'encomendas' : '')
  return <div className="pt-page"><Header profile="Cliente" />
    <main className="pt-wrap pt-centered">
      <div className="pt-option-mark"><Package size={27} aria-hidden="true" /></div>
      <PageIntro title="O que vamos transportar?" description="Escolha a modalidade do frete para continuar." />
      <Card padding="lg" className="pt-form pt-choice-card">
        <RadioGroup name="modality" label="Modalidade do frete" options={modalities} value={value} onChange={setValue} variant="card" orientation="horizontal" required />
        <ActionRow><Button variant="outline" leftIcon={<ArrowLeft size={17} />}>Voltar</Button>
          <Button disabled={!value} rightIcon={<ArrowRight size={17} />}>Continuar</Button></ActionRow>
      </Card>
    </main><Footer />
  </div>
}

const dashboards = {
  padrao: { profile: 'Cliente', title: 'Olá, Lia!', description: 'Veja o próximo frete e acompanhe suas solicitações.', focus: 'Próximo frete', action: 'Solicitar frete', stats: ['Solicitações em aberto', 'Fretes em andamento', 'Fretes concluídos'], main: freightTitle, chip: 'Confirmado' },
  autonomo: { profile: 'Prestador autônomo', title: 'Seus fretes', description: 'Acompanhe as solicitações recebidas e organize suas próximas saídas.', focus: 'Próxima saída', action: 'Ver solicitações', stats: ['Solicitações recebidas', 'Fretes confirmados', 'Fretes concluídos'], main: 'Transporte de pessoas', chip: 'Confirmado' },
  empresa: { profile: 'Empresa', title: 'Operação de fretes', description: 'Organize as próximas saídas, os veículos e os motoristas.', focus: 'Próxima designação', action: 'Ver designações', stats: ['Designações pendentes', 'Fretes confirmados', 'Entregas concluídas'], main: freightTitle, chip: 'Aguardando designação' },
  motorista: { profile: 'Motorista vinculado', title: 'Minha agenda', description: 'Consulte os fretes atribuídos no vínculo ativo.', focus: 'Próxima saída', action: 'Ver agenda', stats: ['Fretes designados', 'Saídas de hoje', 'Entregas concluídas'], main: freightTitle, chip: 'Pronto para início' },
  admin: { profile: 'Administrador', title: 'Análises em aberto', description: 'Acompanhe autorizações por modalidade e contestações.', focus: 'Próxima análise', action: 'Ver autorizações', stats: ['Autorizações em análise', 'Contestações abertas', 'Análises concluídas'], main: 'Via Norte Transportes', chip: 'Em análise' },
}
const dashboardLinks = <><a href="#compromisso">Visão geral</a><a href="#atividade">Atividade</a></>

function Dashboard({ variant }: { variant: string }) {
  const info = dashboards[variant as keyof typeof dashboards] ?? dashboards.padrao
  const admin = info.profile === 'Administrador'
  return <div className="pt-page"><Header profile={info.profile} links={dashboardLinks} />
    <main className="pt-wrap pt-section-stack">
      <PageIntro title={info.title} description={info.description}>
        <Button leftIcon={variant === 'padrao' ? <Plus size={18} /> : undefined}>{info.action}</Button>
      </PageIntro>
      <section id="compromisso" className="pt-dashboard-hero">
        <div className="pt-dashboard-feature">
          <p className="pt-item-meta"><CalendarDays size={18} aria-hidden="true" />{info.focus}</p>
          <h2>{info.main}</h2><Badge variant="info">{info.chip}</Badge>
          {admin ? <p className="pt-feature-note">Autorização para Encomendas · AUT-018</p> : <><RouteNames /><p className="pt-feature-note">{date} · F-2048</p></>}
        </div>
        {admin ? <div className="pt-analysis">
          <Card className="pt-form"><CardHeading title="Dados da análise" icon={ShieldCheck} />
            <dl className="pt-facts"><CardFact label="Atuação">Empresa</CardFact><CardFact label="Modalidade">Encomendas</CardFact></dl>
          </Card>
        </div> : <img src={freightPhoto} alt="" />}
      </section>
      <div className="pt-indicators">
        {info.stats.map((title, index) => <IndicatorCard key={title} title={title} icon={[ClipboardList, Truck, Check][index]} value={[2, 1, 8][index]} />)}
      </div>
      <section id="atividade" className="pt-section-stack pt-compact">
        <h2>Atividade recente</h2>
        <Card><CardHeading title={admin ? 'Pedido de autorização recebido' : 'Solicitação atualizada'} icon={admin ? ShieldCheck : Clock3} meta={admin ? 'Via Norte Transportes · Hoje, 08h40' : 'F-2048 · Hoje, 08h40'} status={<Badge variant="neutral">Hoje</Badge>} /></Card>
      </section>
    </main><Footer />
  </div>
}

const freights = [
  { id: 'F-2048', status: 'Confirmado', tone: 'info', title: freightTitle, ...cities, day: date, price: amount, icon: Package },
  { id: 'F-2031', status: 'Aguardando resposta', tone: 'warning', title: 'Transporte de pessoas', origin: 'Fortaleza, CE', destination: 'Caucaia, CE', day: '17 de dezembro · 15h', price: 'R$ 126,00', icon: UsersRound },
  { id: 'F-1982', status: 'Concluído', tone: 'success', title: freightTitle, origin: 'Maracanaú, CE', destination: 'Fortaleza, CE', day: '5 de dezembro · 11h', price: 'R$ 98,00', icon: Package },
] as const

function Listing({ variant }: { variant: string }) {
  return <div className="pt-page"><Header profile="Cliente" links={<a href="#fretes" aria-current="page">Meus fretes</a>} />
    <main id="fretes" className="pt-wrap pt-section-stack">
      <PageIntro title="Meus fretes" description="Consulte solicitações e acompanhe a situação de cada percurso.">
        <Button leftIcon={<Plus size={18} />}>Solicitar frete</Button>
      </PageIntro>
      <Card className="pt-filters">
        <Input label="Buscar frete" type="search" placeholder="Código, origem ou destino" />
        <Select label="Situação" defaultValue={variant === 'vazio' ? 'cancelado' : 'todos'}><option value="todos">Todas</option><option value="confirmado">Confirmado</option><option value="cancelado">Cancelado</option></Select>
        <Select label="Modalidade"><option>Todas</option><option>Encomendas</option><option>Pessoas</option></Select>
        <Button variant="outline" leftIcon={<Search size={17} />}>Filtrar</Button>
      </Card>
      {variant === 'vazio' ? <EmptyState title="Nenhum frete encontrado" description="Altere os filtros para consultar outros fretes." /> : <>
        <p className="pt-muted">3 fretes encontrados</p>
        <ul className="pt-result-list">{freights.map((item) => <li key={item.id}>
          <Card className="pt-result"><div className="pt-result-main">
            <CardHeading title={item.title} icon={item.icon} meta={item.id + ' · ' + item.day} status={<Badge variant={item.tone}>{item.status}</Badge>} />
            <RouteNames origin={item.origin} destination={item.destination} />
          </div>
          <div className="pt-result-actions"><CardAmount>{item.price}</CardAmount>
            <Button size="sm" variant="ghost" rightIcon={<ChevronRight size={17} />}>Ver detalhes</Button></div></Card>
        </li>)}</ul>
      </>}
    </main><Footer />
  </div>
}

function Detail({ variant }: { variant: string }) {
  const completed = variant === 'concluido'
  return <div className="pt-page"><Header profile="Cliente" links={<a href={location.pathname + '?modelo=listagem'}>Meus fretes</a>} />
    <main className="pt-wrap pt-section-stack">
      <a className="pt-text-link" href={location.pathname + '?modelo=listagem'}><ArrowLeft size={17} aria-hidden="true" />Voltar aos fretes</a>
      <PageIntro title={freightTitle} description="Frete F-2048 · Encomendas"><Badge variant={completed ? 'success' : 'info'}>{completed ? 'Concluído' : 'Confirmado'}</Badge></PageIntro>
      <Card padding="lg" className="pt-detail-route">
        <CardHeading title="Percurso" icon={Route} meta={date} />
        <CardRoute {...cities} />
      </Card>
      <div className="pt-split">
        <section className="pt-section-stack pt-compact">
          <Card className="pt-form"><CardHeading title="Detalhes da encomenda" icon={Package} /><dl className="pt-facts">
            <CardFact label="Conteúdo">Caixas de livros</CardFact><CardFact label="Volumes">3 caixas</CardFact>
            <CardFact label="Peso total">24 kg</CardFact><CardFact label="Modalidade">Encomendas</CardFact>
          </dl></Card>
          <Card className="pt-form"><CardHeading title="Acompanhamento" icon={Clock3} />
            <ol className="pt-timeline">
              {completed && <li><strong>Entrega concluída</strong><span>14 de dezembro · 10h10</span></li>}
              <li><strong>Contratação confirmada</strong><span>10 de dezembro · 14h20</span></li>
              <li><strong>Solicitação enviada</strong><span>10 de dezembro · 09h45</span></li>
            </ol>
          </Card>
        </section>
        <aside><Card className="pt-form"><CardHeading title="Prestador contratado" icon={Building2} meta="Empresa" />
          <strong>Via Norte Transportes</strong>
          <div className="pt-summary-total"><span>Valor acordado</span><CardAmount>{amount}</CardAmount></div>
          <Button variant="outline" fullWidth>{completed ? 'Avaliar frete' : 'Ver condições'}</Button>
        </Card></aside>
      </div>
    </main><Footer />
  </div>
}

function Journey({ variant }: { variant: string }) {
  const review = variant === 'revisao'
  return <div className="pt-page"><Header profile="Cliente" />
    <main className="pt-wrap pt-journey pt-section-stack">
      <PageIntro title="Solicitar frete" description="Informe o percurso e os detalhes da encomenda." />
      <StepIndicator label="Etapas da solicitação" current={review ? 3 : 2} labels={['Percurso', 'Detalhes', 'Revisão']} />
      <div className="pt-split">
        <Card padding="lg" className="pt-form">
          <CardHeading title={review ? 'Revise sua solicitação' : 'O que será transportado?'} icon={Package} />
          {review ? <dl className="pt-facts"><CardFact label="Conteúdo">Caixas de livros</CardFact><CardFact label="Volumes">3 caixas</CardFact><CardFact label="Peso total">24 kg</CardFact><CardFact label="Volume total">0,12 m³</CardFact></dl> : <>
            <Textarea label="Descrição da encomenda" defaultValue="Caixas de livros" />
            <div className="pt-fields"><Input label="Quantidade de volumes" type="number" defaultValue="3" /><Input label="Peso total (kg)" type="number" defaultValue="24" /></div>
            <Input label="Volume total (m³)" placeholder="Ex. 0,12" />
            <Checkbox label="Confirmo que se trata de um serviço comum." defaultChecked />
          </>}
          <ActionRow><Button variant="outline" leftIcon={<ArrowLeft size={17} />}>Voltar</Button>
            <Button rightIcon={<ArrowRight size={17} />}>{review ? 'Confirmar dados' : 'Revisar dados'}</Button></ActionRow>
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
  return <div className="pt-page pt-institutional"><Header links={publicLinks} action={<a className="pt-header-action" href="?modelo=autenticacao">Entrar <ArrowRight size={16} aria-hidden="true" /></a>} />
    <main>
      <section className="pt-public-hero pt-wrap">
        <div className="pt-public-copy">
          <p className="pt-item-meta"><MapPin size={18} aria-hidden="true" />Fretes de pessoas e encomendas</p>
          <h1>O frete certo para o seu próximo trajeto.</h1>
          <p>Encontre quem pode transportar pessoas e encomendas, compare estimativas e acompanhe seu frete pelo MUV.</p>
          <div className="pt-actions"><a className="pt-hero-action" href="#modalidades">Conhecer modalidades <ArrowRight size={18} aria-hidden="true" /></a>
            <a className="pt-text-link" href="#como-funciona">Como funciona <ArrowDown size={16} aria-hidden="true" /></a></div>
        </div>
        <div className="pt-hero-photo"><img src={freightPhoto} alt="Veículo de transporte preparado para a coleta de encomendas" /></div>
      </section>
      <section id="modalidades" className="pt-public-section"><div className="pt-wrap pt-section-stack pt-compact">
        <h2>Escolha o que precisa transportar</h2>
        <div className="pt-public-modalities">{modalities.map(({ value, label, description, icon }) =>
          <Card key={value} padding="lg"><CardHeading title={label} icon={icon} meta={description} /></Card>)}</div>
      </div></section>
      <section id="como-funciona" className="pt-wrap pt-section-stack pt-public-steps">
        <h2>Como funciona</h2>
        <ol>{[
          ['Informe o trajeto', 'Preencha origem, destino e data do frete.'],
          ['Compare prestadores', 'Veja os serviços disponíveis e as estimativas.'],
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
