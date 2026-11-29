import { Bell, Car, CircleCheck, MapPin, Menu, Package, ShieldCheck, UsersRound } from 'lucide-react'
import Logo from '../../components/common/Logo'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'

const colors = [
  ['primary', '#1D695B'], ['primary-dark', '#174F45'], ['primary-light', '#E4F2ED'], ['primary-soft', '#CAE1D8'],
  ['background', '#F3F6F5'], ['surface', '#FFFFFF'], ['foreground', '#233135'], ['muted', '#53636A'],
  ['border', '#DEE6E7'], ['input', '#F3F6F5'], ['disabled', '#B0B8BB'],
]

const semantic = [
  ['success', 'Sucesso', '#1D695B', '#E4F2ED'],
  ['warning', 'Atenção', '#93601E', '#FFF3DE'],
  ['danger', 'Erro', '#AF4646', '#FCEDED'],
  ['info', 'Informação', '#315F94', '#E9F1FA'],
  ['neutral', 'Neutro', '#606F74', '#EEF3F4'],
] as const

export function Palette() {
  return <div className="ds-flow">
    <ul className="ds-swatches">{colors.map(([name, hex]) => <li key={name}>
      <span aria-hidden="true" className="ds-swatch" style={{ backgroundColor: `var(--color-${name})` }} />
      <code>{name}</code><small>{hex}</small>
    </li>)}</ul>
    <ul className="ds-swatches">{semantic.map(([name, label, ink, fill]) => <li key={name}>
      <Badge variant={name}>{label}</Badge>
      <code>{name}</code><small>{ink} / {fill}</small>
    </li>)}</ul>
  </div>
}

const typography = [
  ['Display', '48 px · 700', 'text-muv-display font-bold', 'De origem a destino'],
  ['H1', '32 px · 700', 'text-muv-h1 font-bold', 'Fretes disponíveis'],
  ['H2', '24 px · 600', 'text-muv-h2 font-semibold', 'Detalhes do percurso'],
  ['H3', '20 px · 600', 'text-muv-h3 font-semibold', 'Embarque previsto'],
  ['H4', '16 px · 600', 'text-muv-h4 font-semibold', 'Fortaleza, CE'],
  ['Body', '16 px · 400', 'text-muv-body', 'Encontre o prestador para a sua viagem.'],
  ['Label', '14 px · 500', 'text-muv-label font-medium', 'Ponto de encontro'],
  ['Small', '13 px · 400', 'text-muv-small', 'Informe uma referência conhecida.'],
  ['Caption', '12 px · 500', 'text-muv-caption font-medium', 'Atualizado às 09h30'],
]

export function Typography() {
  return <ul className="ds-type-scale divide-y divide-border">{typography.map(([name, measure, className, sample]) => <li key={name} className="py-2">
    <span className="text-muv-small text-muted">{name} · {measure}</span>
    <p className={className}>{sample}</p>
  </li>)}</ul>
}

export function Spacing() {
  return <ul className="flex flex-wrap items-end gap-3">{[1, 2, 3, 4, 5, 6, 8, 10, 12, 16].map((unit) => <li className="grid justify-items-center gap-2 text-muv-caption text-muted" key={unit}>
    <div className="rounded-sm bg-primary" aria-hidden="true" style={{ width: `calc(var(--spacing) * ${unit})`, height: `calc(var(--spacing) * ${unit})` }} />
    {unit * 4} px
  </li>)}</ul>
}

export function Surfaces() {
  return <ul className="ds-demo-grid">
    <li className="rounded-muv-button border border-border bg-surface p-3 shadow-muv-sm"><strong>Controle</strong><p>8 px · sombra suave</p></li>
    <li className="rounded-muv-card border border-border bg-surface p-3 shadow-muv-md"><strong>Card</strong><p>12 px · sombra média</p></li>
    <li className="rounded-muv-panel border border-border bg-surface p-3 shadow-muv-lg"><strong>Painel</strong><p>16 px · sombra elevada</p></li>
  </ul>
}

const icons = [
  [MapPin, 'Localização'], [Car, 'Veículo'], [UsersRound, 'Pessoas'], [Package, 'Encomenda'],
  [ShieldCheck, 'Autorização'], [CircleCheck, 'Confirmação'], [Bell, 'Notificações'], [Menu, 'Menu'],
] as const

export function Iconography() {
  return <div className="ds-flow">
    <div className="ds-row"><Logo /><Logo variant="symbol" /><span className="rounded-muv-button bg-primary-dark p-2"><Logo variant="inverse" /></span></div>
    <ul className="ds-demo-grid">{icons.map(([Icon, label]) => <li key={label} className="flex items-center gap-2"><Icon className="text-primary" size={20} aria-hidden="true" />{label}</li>)}</ul>
  </div>
}

export function ControlDimensions() {
  return <div className="ds-flow">
    <div className="ds-row"><Button size="sm">36 px</Button><Button>44 px</Button><Button size="lg">48 px</Button></div>
    <Input label="Campo de formulário · mínimo de 46 px" placeholder="Digite um destino" />
    <p className="text-muv-small text-muted">Cabeçalho de referência 80 px · barra lateral 232 px · ícone 20 px · símbolo 32 px</p>
  </div>
}

export function Responsive() {
  return <div className="ds-flow">
    <div className="ds-demo-grid" aria-label="Distribuição dos dados conforme o espaço">
      {['Origem', 'Destino', 'Modalidade'].map((label) => <div key={label} className="rounded-muv-card border border-border bg-surface p-3 font-semibold">{label}</div>)}
    </div>
    <p className="text-muv-small text-muted">Colunas se reorganizam conforme o espaço. Na prévia responsiva, compare as categorias em 390 e 1440 px.</p>
  </div>
}
