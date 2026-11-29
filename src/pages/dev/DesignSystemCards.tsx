import { useId, useState } from 'react'
import type { ComponentProps, ReactNode } from 'react'
import {
  ArrowRight, BadgeCheck, Bell, BriefcaseBusiness, Building2, CalendarDays, CarFront, Check,
  ClipboardList, Clock3, FileCheck2, Gauge, Handshake, History, Info, MapPin, Route,
  Search, ShieldCheck, Star, Truck, UserRound, UsersRound, Wallet,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { FreightStatusBadge, RequestStatusBadge } from '../../components/common/FreightStatusBadge'
import Avatar from '../../components/common/Avatar'
import Modal from '../../components/feedback/Modal'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import CardHeading from '../../components/common/CardHeading'
import { CardAmount, CardFact, CardRating, CardRoute, IndicatorCard } from '../../components/common/CardContent'
import VehicleCategoryIllustration from '../../components/common/VehicleCategoryIllustration'

type BadgeVariant = ComponentProps<typeof Badge>['variant']
type DetailVariant = ComponentProps<typeof Button>['variant']

function CardIcon({ icon: Icon }: { icon: LucideIcon }) {
  return <span className="ds-card-icon"><Icon size={20} aria-hidden="true" /></span>
}

function RecordTitle({ title, meta, icon, identity, state, tone, status }: {
  title: string
  meta?: ReactNode
  icon?: LucideIcon
  identity?: ReactNode
  status?: ReactNode
  state?: string
  tone?: BadgeVariant
}) {
  return <div className="ds-record-title">
    <CardHeading level={4} title={title} meta={meta} icon={icon} identity={identity}
      status={status ?? (state && <Badge variant={tone} className="!text-muv-caption">{state}</Badge>)} />
  </div>
}

function Facts({ items }: { items: readonly (readonly [string, ReactNode])[] }) {
  return <dl className="ds-facts">{items.map(([label, value]) => <CardFact key={label} label={label}>{value}</CardFact>)}</dl>
}

function Details({ label, title, children, variant = 'outline' }: {
  label: string
  title: string
  children: ReactNode
  variant?: DetailVariant
}) {
  const [open, setOpen] = useState(false)
  return <>
    <Button size="sm" variant={variant} aria-haspopup="dialog" onClick={() => setOpen(true)} rightIcon={variant !== 'ghost' && <ArrowRight size={15} />}>{label}</Button>
    <Modal open={open} onClose={() => setOpen(false)} title={title}
      footer={<Button data-modal-initial-focus onClick={() => setOpen(false)}>Fechar detalhes</Button>}>{children}</Modal>
  </>
}

function Trip({ from, to }: { from: string; to: string }) {
  return <CardRoute origin={from} destination={to} />
}

export function Information() {
  return <Card padding="sm" className="ds-record ds-notice">
    <RecordTitle icon={Info} title="Ponto de encontro" state="Orientação" tone="info" />
    <p className="text-muv-small text-muted">Encontre o motorista no portão principal. Chegue 15 minutos antes do embarque.</p>
    <Details label="Ver referência" title="Ponto de encontro"><Facts items={[['Local', 'Portão principal do Terminal Aurora'], ['Chegada sugerida', '07h45']]} /></Details>
  </Card>
}

export function Metric() {
  return <IndicatorCard level={4} icon={Gauge} title="Fretes concluídos" meta="Novembro de 2026" value={18}>
    <div className="ds-metric-track" aria-hidden="true"><span style={{ width: '75%' }} /></div>
    <p className="text-muv-small text-muted"><strong className="text-primary">18 de 24</strong> fretes do mês foram concluídos.</p>
  </IndicatorCard>
}

export function Identification() {
  return <Card padding="sm" className="ds-record">
    <RecordTitle identity={<Avatar name="Lia Santos" size="lg" />} title="Lia Santos" meta="ID DEMO-027" />
    <Facts items={[['Município', 'Quixadá, CE'], ['Atuação', 'Cliente']]} />
  </Card>
}

export function Monetary() {
  return <Card padding="sm" className="ds-record ds-money">
    <RecordTitle icon={Wallet} title="Valor vigente" meta={<>Frete de pessoas · <span className="inline-block">F-218</span></>} />
    <div className="ds-monetary-value">R$ 510,00</div>
    <dl className="ds-breakdown">
      <div><dt>Valor base estimado</dt><dd>R$ 420,00</dd></div>
      <div><dt>Valor original contratado</dt><dd>R$ 480,00</dd></div>
    </dl>
  </Card>
}

const categories = [
  { id: 'van', label: 'Van de passageiros', mode: 'Pessoas', category: 'VAN', icon: CarFront },
  { id: 'bau', label: 'Caminhão baú', mode: 'Encomendas', category: 'TRUCK', icon: Truck },
] as const

const providers = [
  { name: 'Rota do Sertão', type: 'Prestador autônomo', icon: UserRound, rating: '4,9/5', reviews: 18, estimate: 'R$ 420,00' },
  { name: 'Rota Norte', type: 'Empresa', icon: Building2, rating: '4,8/5', reviews: 24, estimate: 'R$ 445,00' },
  { name: 'Cooperativa Horizonte', type: 'Cooperativa', icon: UsersRound, rating: '4,7/5', reviews: 32, estimate: 'R$ 460,00' },
]

export function Provider() {
  const [selected, setSelected] = useState<string | null>(null)
  const category = categories[0]
  return <div className="ds-flow">
    <div className="ds-comparison-context">
      <VehicleCategoryIllustration category={category.category} caption={false} />
      <div>
        <p className="text-muv-small text-muted">Categoria comparada · {category.mode}</p>
        <strong>{category.label}</strong>
        <p className="text-muv-small text-muted">Ilustração da categoria · Disponibilidade não verificada</p>
      </div>
    </div>
    <div className="ds-card-grid">
      {providers.map(({ name, type, icon, rating, reviews, estimate }) => {
        const isSelected = selected === name
        return <Card key={name} padding="sm" data-selected={isSelected} className="ds-record ds-selectable" elevated>
          <RecordTitle icon={icon} title={name} meta={`${type} · Quixadá, CE`} />
          <div className="ds-row text-muv-small">
            <span className="ds-icon-text"><Star size={16} aria-hidden="true" /> <strong>{rating}</strong> <span className="text-muted">({reviews} avaliações)</span></span>
          </div>
          <div className="ds-action-row">
            <div><p>Valor base estimado</p><CardAmount>{estimate}</CardAmount></div>
            <div className="ds-row">
              <Details label="Ver perfil" title={name} variant="ghost"><p>{type} com atendimento fictício na modalidade Pessoas a partir de Quixadá.</p></Details>
              <Button size="sm" aria-pressed={isSelected} leftIcon={isSelected ? <Check size={16} /> : undefined}
                onClick={() => setSelected(isSelected ? null : name)}>{isSelected ? 'Prestador selecionado' : 'Selecionar prestador'}</Button>
            </div>
          </div>
        </Card>
      })}
    </div>
  </div>
}

export function VehicleCategory() {
  const name = useId()
  const [selected, setSelected] = useState<string | null>(null)
  return <fieldset className="ds-card-options">
    <legend className="mb-2 text-muv-small font-semibold">Compare as categorias</legend>
    <div className="ds-card-grid">
      {categories.map(({ id, label, mode, category, icon }) => <label key={id} className="ds-category-option ds-selectable" data-selected={selected === id}>
        <VehicleCategoryIllustration category={category} caption={false} />
        <span className="ds-category-content">
          <CardIcon icon={icon} />
          <span className="min-w-0 flex-1"><strong className="block">{label}</strong><span className="text-muv-small text-muted">{mode}</span></span>
          <input type="radio" name={name} value={id} checked={selected === id} onChange={() => setSelected(id)} className="size-5 shrink-0 accent-primary" />
        </span>
      </label>)}
    </div>
  </fieldset>
}

export function Need() {
  return <Card padding="sm" className="ds-record">
    <RecordTitle icon={ClipboardList} title="Resumo da necessidade" meta="Embarque em 19 de novembro · 08h" />
    <Trip from="Quixadá, CE" to="Fortaleza, CE" />
    <Facts items={[['Passageiros', '8 pessoas'], ['Bagagem', '1 volume por pessoa']]} />
  </Card>
}

export function Request() {
  return <Card padding="sm" elevated className="ds-record">
    <RecordTitle icon={ClipboardList} title="Solicitação de pessoas" meta="S-042" status={<RequestStatusBadge status="awaitingClientDecision" />} />
    <Trip from="Quixadá, CE" to="Fortaleza, CE" />
    <div className="ds-action-row"><div><p>Valor proposto</p><CardAmount>R$ 480,00</CardAmount></div>
      <Details label="Ver proposta" title="Proposta · S-042" variant="primary"><Facts items={[['Prestador', 'Rota do Sertão'], ['Valor base estimado', 'R$ 420,00'], ['Valor proposto', 'R$ 480,00']]} /></Details>
    </div>
  </Card>
}

export function Freight() {
  return <div className="ds-card-grid">
    <Card padding="sm" className="ds-record ds-freight" elevated>
      <RecordTitle icon={Route} title="Frete de pessoas" meta="Frete F-218" status={<FreightStatusBadge status="EM_EXECUCAO" />} />
      <Trip from="Quixadá, CE" to="Fortaleza, CE" />
      <Facts items={[['Motorista', 'Caio Lima'], ['Veículo', 'Van · DEMO-12'], ['Embarque', '19 nov. · 08h']]} />
      <div className="ds-action-row">
        <div><p>Valor vigente</p><CardAmount>R$ 510,00</CardAmount></div>
        <Details label="Acompanhar frete" title="Acompanhamento · F-218" variant="primary"><Trip from="Quixadá, CE" to="Fortaleza, CE" /><p className="mt-3">Frete iniciado às 08h05.</p></Details>
      </div>
    </Card>
    <Card padding="sm" className="ds-record">
      <RecordTitle icon={Route} title="Frete de encomendas" meta="Frete F-205 · 12 nov." status={<FreightStatusBadge status="CONCLUIDO" />} />
      <p className="ds-icon-text"><MapPin size={17} aria-hidden="true" /> Sobral → Fortaleza</p>
      <div className="ds-action-row"><div><p>Valor vigente</p><CardAmount>R$ 310,00</CardAmount></div>
        <Details label="Ver frete" title="Frete concluído · F-205"><p>Entrega fictícia registrada em Fortaleza às 16h20.</p></Details>
      </div>
    </Card>
  </div>
}

export function Driver() {
  return <Card padding="sm" className="ds-record">
    <RecordTitle title="Caio Lima" meta="Motorista · MOT-008" identity={<Avatar name="Caio Lima" size="lg" />} state="Vínculo ativo" tone="success" />
    <Facts items={[['Organização', 'Cooperativa Horizonte'], ['Modalidade', 'Encomendas']]} />
    <Details label="Ver motorista" title="Motorista · MOT-008"><p>Caio Lima é um motorista fictício vinculado à Cooperativa Horizonte.</p></Details>
  </Card>
}

export function Vehicle() {
  return <Card padding="sm" className="ds-record">
    <RecordTitle icon={Truck} title="Caminhão baú" meta="Veículo · DEMO-32" state="Ativo" tone="success" />
    <VehicleCategoryIllustration category="TRUCK" />
    <Facts items={[['Capacidade cadastrada', '1.500 kg'], ['Modalidade', 'Encomendas']]} />
    <Details label="Ver veículo" title="Veículo · DEMO-32"><p>Caminhão fictício com compartimento fechado e capacidade cadastrada de 1.500 kg. A imagem ilustra a categoria.</p></Details>
  </Card>
}

export function Rate() {
  return <Card padding="sm" className="ds-record">
    <RecordTitle icon={Wallet} title="Tarifa para van" meta="Rota do Sertão · Pessoas" state="Ativa" tone="success" />
    <p className="ds-monetary-value">R$ 1,80 <small className="inline-block">/ km</small></p>
    <dl className="ds-breakdown"><div><dt>Valor mínimo do frete</dt><dd>R$ 60,00</dd></div><div><dt>Categoria</dt><dd>Van</dd></div></dl>
  </Card>
}

export function Authorization() {
  return <Card padding="sm" className="ds-record ds-notice ds-notice-warning">
    <RecordTitle icon={ShieldCheck} title="Autorização · AUT-014" meta="Cooperativa Horizonte" state="Em análise" tone="warning" />
    <Facts items={[['Enviada em', '18 nov. de 2026'], ['Modalidade', 'Encomendas']]} />
    <Details label="Acompanhar análise" title="Autorização · AUT-014"><p>O pedido fictício está em análise para a modalidade Encomendas.</p></Details>
  </Card>
}

export function Invitation() {
  return <div className="ds-card-grid">
    <Card padding="sm" className="ds-record">
      <RecordTitle icon={Handshake} title="Convite recebido" meta="Cooperativa Horizonte" state="Pendente" tone="warning" />
      <p className="text-muv-small text-muted">Convite fictício para atuar como motorista vinculado.</p>
      <Details label="Revisar convite" title="Convite da Cooperativa Horizonte"><Facts items={[['Atuação', 'Motorista vinculado'], ['Modalidade', 'Encomendas']]} /></Details>
    </Card>
    <Card padding="sm" className="ds-record">
      <RecordTitle icon={BadgeCheck} title="Vínculo com Rota Norte" meta="Motorista · Caio Lima" state="Ativo" tone="success" />
      <p className="ds-icon-text text-muv-small text-muted"><CalendarDays size={17} aria-hidden="true" /> Desde 06 nov. de 2026</p>
    </Card>
  </div>
}

export function Notification() {
  const [read, setRead] = useState(false)
  return <Card padding="sm" className={read ? 'ds-record' : 'ds-record ds-notice'}>
    <RecordTitle icon={Bell} title="Nova proposta recebida" meta="Hoje, 09h40 · Solicitação S-042" state={read ? 'Lida' : 'Não lida'} tone={read ? 'neutral' : 'info'} />
    <div className="ds-row">
      <Details label="Abrir proposta" title="Proposta recebida · S-042"><p>Rota do Sertão enviou uma proposta fictícia no valor de R$ 480,00.</p></Details>
      <Button size="sm" variant="ghost" onClick={() => setRead(!read)}>{read ? 'Marcar como não lida' : 'Marcar como lida'}</Button>
    </div>
    <span className="sr-only" role="status">Notificação {read ? 'lida' : 'não lida'}</span>
  </Card>
}

export function Review() {
  return <Card padding="sm" className="ds-record">
    <RecordTitle title="Lia Santos" meta="Avaliação do frete F-205" identity={<Avatar name="Lia Santos" />} />
    <CardRating score={5} />
    <blockquote>“Chegou no horário combinado e me avisou antes do embarque.”</blockquote>
  </Card>
}

export function Dispute() {
  return <Card padding="sm" className="ds-record ds-notice ds-notice-warning">
    <RecordTitle icon={FileCheck2} title="Contestação · CT-018" meta="Vinculada ao frete F-205" state="Em análise" tone="warning" />
    <Facts items={[['Motivo', 'Divergência no horário'], ['Abertura', '16 nov. de 2026']]} />
    <Details label="Ver contestação" title="Contestação · CT-018"><p>O cliente solicitou análise da divergência entre o horário previsto e o registrado.</p></Details>
  </Card>
}

export function LostAndFound() {
  return <Card padding="sm" className="ds-record">
    <RecordTitle icon={Search} title="Mochila azul" meta="Registro AP-006 · Frete F-218" state="Em guarda" tone="warning" />
    <Facts items={[['Última referência', 'Banco traseiro da van'], ['Registro', '19 nov. · 11h20']]} />
    <Details label="Ver registro" title="Objeto encontrado · AP-006"><p>Mochila azul de tecido, registrada em uma viagem fictícia.</p></Details>
  </Card>
}

export function HistoryCard() {
  return <Card padding="sm" className="ds-record">
    <RecordTitle icon={History} title="Histórico · F-205" meta="12 de novembro de 2026" status={<FreightStatusBadge status="CONCLUIDO" />} />
    <ol className="ds-card-events">
      <li><Clock3 size={16} aria-hidden="true" /><time dateTime="2026-11-12T14:05:00-03:00">14h05</time><strong>Saída registrada</strong></li>
      <li><Check size={16} aria-hidden="true" /><time dateTime="2026-11-12T16:20:00-03:00">16h20</time><strong>Entrega concluída</strong></li>
    </ol>
  </Card>
}

export function ActingProfile() {
  const name = useId()
  const [profile, setProfile] = useState('cliente')
  return <fieldset className="ds-card-options">
    <legend className="mb-2 text-muv-small font-semibold">Atuações de Lia Santos</legend>
    <div className="ds-card-grid">
      {([
        ['cliente', 'Cliente', 'Solicitações e fretes contratados', UsersRound],
        ['prestador', 'Prestadora autônoma', 'Atendimento de fretes de pessoas', BriefcaseBusiness],
      ] as const).map(([value, label, description, icon]) => <label key={value} className="ds-profile-choice ds-selectable" data-selected={profile === value}>
        <CardIcon icon={icon} />
        <span className="min-w-0 flex-1"><strong className="block">{label}</strong><span className="text-muv-small text-muted">{description}</span></span>
        <input type="radio" name={name} value={value} checked={profile === value} onChange={() => setProfile(value)} className="size-5 shrink-0 accent-primary" />
      </label>)}
    </div>
    <p className="mt-2 text-muv-small text-muted" role="status">Atuação selecionada na prévia: {profile === 'cliente' ? 'Cliente' : 'Prestadora autônoma'}.</p>
  </fieldset>
}
