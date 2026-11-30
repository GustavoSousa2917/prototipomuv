import { initialProfileOptions } from '../../components/common/initialProfileOptions'
import { useEffect, useId, useState } from 'react'
import type { ComponentProps } from 'react'
import { ArrowDown, ArrowRight, Bell, Filter, Info, Package, Plus, UsersRound } from 'lucide-react'
import TextLink from '../../components/ui/TextLink'
import Tabs from '../../components/ui/Tabs'
import PreviousNext from '../../components/ui/PreviousNext'
import Avatar from '../../components/common/Avatar'
import PageHeader from '../../components/common/PageHeader'
import StepIndicator from '../../components/common/StepIndicator'
import Alert from '../../components/feedback/Alert'
import ConfirmDialog from '../../components/feedback/ConfirmDialog'
import EmptyState from '../../components/feedback/EmptyState'
import Loading from '../../components/feedback/Loading'
import Modal from '../../components/feedback/Modal'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import Checkbox from '../../components/ui/Checkbox'
import DataTable from '../../components/ui/DataTable'
import Input from '../../components/ui/Input'
import PasswordInput from '../../components/ui/PasswordInput'
import RadioGroup from '../../components/ui/RadioGroup'
import Select from '../../components/ui/Select'
import Textarea from '../../components/ui/Textarea'
import { FreightTimeline } from '../client/FreightExecutionPanel'

export function ButtonDemo() {
  const [message, setMessage] = useState('')
  return <div className="ds-flow">
    <div className="ds-row">
      {([['primary', 'Principal'], ['secondary', 'Secundário'], ['outline', 'Contorno'], ['ghost', 'Discreto'], ['danger', 'Perigo']] as const).map(([variant, label]) => <Button key={variant} variant={variant} onClick={() => setMessage(`Acionou ${label.toLowerCase()}.`)}>{label}</Button>)}
    </div>
    <div className="ds-row"><Button size="sm" leftIcon={<Plus size={16} />} onClick={() => setMessage('Acionou o botão pequeno.')}>Pequeno</Button><Button size="lg" variant="outline" onClick={() => setMessage('Acionou o botão grande.')}>Grande</Button><Button loading>Processando</Button><Button disabled>Desabilitado</Button></div>
    <Button fullWidth variant="outline" onClick={() => setMessage('Acionou o botão de largura total.')}>Largura total</Button>
    <p role="status" className="text-muv-small text-muted">{message}</p>
  </div>
}

export function LinkDemo() {
  return <div className="ds-row">
    <TextLink href="/dev/design-system#paleta">Consultar paleta <ArrowDown size={16} aria-hidden="true" /></TextLink>
    <TextLink to="/dev/design-system" reloadDocument>Abrir catálogo completo</TextLink>
  </div>
}

function IconButton({ icon: Icon, className = '', ...props }: Omit<ComponentProps<typeof Button>, 'children' | 'leftIcon' | 'rightIcon' | 'size'> & {
  icon: typeof Bell
  'aria-label': string
}) {
  return <Button {...props} size="sm" className={`ds-icon-button ${className}`}><Icon size={20} aria-hidden="true" /></Button>
}

export function IconButtonDemo() {
  const [enabled, setEnabled] = useState(false)
  return <div className="ds-row">
    <IconButton icon={Bell} aria-label="Avisos da demonstração" aria-pressed={enabled} variant={enabled ? 'primary' : 'outline'} onClick={() => setEnabled(!enabled)} />
    <IconButton icon={ArrowRight} aria-label="Avançar indisponível" variant="ghost" disabled />
    <span role="status" className="text-muv-small text-muted">Avisos {enabled ? 'ligados' : 'desligados'}</span>
  </div>
}

export function InputDemo() {
  const [value, setValue] = useState('')
  const [submitted, setSubmitted] = useState(false)
  return <form noValidate className="ds-flow" onSubmit={(event) => { event.preventDefault(); setSubmitted(true) }}>
    <Input label="Cidade de origem" required value={value} onChange={(event) => setValue(event.target.value)}
      placeholder="Ex. Quixadá" helperText="Informe o município de partida."
      error={submitted && !value.trim() ? 'Preencha a cidade de origem.' : undefined} />
    <Input label="Código gerado" value="MUV-042" disabled />
    <div className="ds-row"><Button type="submit" size="sm" variant="outline">Validar campo</Button>
      <span role="status" className="text-muv-small">{submitted && (value.trim() ? 'Campo válido.' : 'Confira a cidade de origem.')}</span></div>
  </form>
}

export function PasswordDemo() {
  return <PasswordInput label="Senha fictícia" defaultValue="SomenteDemo" autoComplete="off" />
}

function ModalityOptions() {
  return <><option value="">Selecione</option><option value="pessoas">Pessoas</option><option value="encomendas">Encomendas</option></>
}

export function SelectDemo() {
  return <div className="ds-flow">
    <Select label="Modalidade" helperText="Escolha um tipo de frete." defaultValue=""><ModalityOptions /></Select>
    <Select label="Modalidade obrigatória" required error="Selecione uma modalidade." defaultValue=""><ModalityOptions /></Select>
    <Select label="Modalidade bloqueada" disabled defaultValue="pessoas"><ModalityOptions /></Select>
  </div>
}

export function TextareaDemo() {
  return <div className="ds-flow">
    <Textarea label="Observações" rows={2} placeholder="Ex. Embarque no portão principal." />
    <Textarea label="Descrição da ocorrência" rows={2} error="Inclua uma descrição." required />
    <Textarea label="Observação registrada" rows={2} defaultValue="Acesso pela entrada lateral." disabled />
  </div>
}

export function CheckboxDemo() {
  return <div className="ds-flow">
    <Checkbox label="Receber um aviso" description="Informe quando houver uma nova proposta." />
    <Checkbox label="Li o resumo" defaultChecked />
    <Checkbox label="Concordo com a demonstração" error="Confirme para continuar." />
    <Checkbox label="Aviso obrigatório" defaultChecked disabled />
    <Checkbox label="Frete de encomendas" variant="card" icon={Package} defaultChecked />
  </div>
}

export function RadioDemo() {
  const id = useId()
  const [mode, setMode] = useState('pessoas')
  const [period, setPeriod] = useState('manha')
  const [profile, setProfile] = useState('')
  return <div className="ds-flow">
    <RadioGroup name={`${id}-mode`} label="Modalidade" variant="card" value={mode} onChange={setMode} options={[
      { value: 'pessoas', label: 'Pessoas', description: 'Transporte de passageiros', icon: UsersRound },
      { value: 'encomendas', label: 'Encomendas', description: 'Transporte de volumes', icon: Package },
    ]} />
    <RadioGroup name={`${id}-profile`} label="Escolha seu perfil de atuação inicial." variant="card"
      orientation="horizontal" value={profile} onChange={setProfile} options={initialProfileOptions} />
    <RadioGroup name={`${id}-period`} label="Turno" value={period} onChange={setPeriod} options={[
      { value: 'manha', label: 'Manhã' }, { value: 'tarde', label: 'Tarde' }, { value: 'noite', label: 'Noite', disabled: true },
    ]} />
  </div>
}

const badgeVariants = [
  ['success', 'Concluído'], ['warning', 'Em análise'], ['danger', 'Cancelado'], ['info', 'Enviado'], ['neutral', 'Rascunho'],
] as const

export function BadgeDemo() {
  return <div className="ds-row">{badgeVariants.map(([variant, label]) => <Badge key={variant} variant={variant}>{label}</Badge>)}</div>
}

export function AlertDemo() {
  return <div className="ds-demo-grid">
    <Alert variant="success" title="Registro salvo">Os dados foram atualizados.</Alert>
    <Alert variant="warning" title="Em análise">Acompanhe a autorização.</Alert>
    <Alert variant="danger" title="Campo obrigatório">Confira a cidade de origem.</Alert>
    <Alert variant="info">A proposta aguarda resposta.</Alert>
  </div>
}

export function ModalDemo() {
  const [size, setSize] = useState<'sm' | 'md' | 'lg'>()
  return <>
    <div className="ds-row">
      {([['sm', 'Pequeno'], ['md', 'Médio'], ['lg', 'Grande']] as const).map(([value, label]) => <Button size="sm" variant="outline" key={value} aria-haspopup="dialog" onClick={() => setSize(value)}>Abrir {label.toLowerCase()}</Button>)}
    </div>
    <Modal open={Boolean(size)} size={size} onClose={() => setSize(undefined)} title="Detalhes da prévia"
      footer={<Button data-modal-initial-focus onClick={() => setSize(undefined)}>Fechar prévia</Button>}>
      <p>Solicitação fictícia entre Quixadá e Fortaleza.</p>
    </Modal>
  </>
}

export function ConfirmDemo() {
  const [action, setAction] = useState<'primary' | 'danger'>()
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)
  const danger = action === 'danger'

  useEffect(() => {
    if (!loading) return
    const timer = window.setTimeout(() => {
      setLoading(false)
      setAction(undefined)
      setResult(danger ? 'Seleção removida na demonstração.' : 'Seleção confirmada na demonstração.')
    }, 750)
    return () => window.clearTimeout(timer)
  }, [loading, danger])
  return <div className="ds-flow">
    <div className="ds-row">
      <Button size="sm" aria-haspopup="dialog" onClick={() => setAction('primary')}>Confirmar seleção</Button>
      <Button size="sm" aria-haspopup="dialog" variant="danger" onClick={() => setAction('danger')}>Remover seleção</Button>
    </div>
    <ConfirmDialog open={Boolean(action)} variant={action} loading={loading} title={danger ? 'Remover seleção?' : 'Confirmar seleção?'}
      description="A ação afeta somente este exemplo."
      onClose={() => { setAction(undefined); setResult('Demonstração cancelada.') }}
      onConfirm={() => setLoading(true)} />
    <p role="status" className="text-muv-small text-muted">{result}</p>
  </div>
}

const tabs = [
  ['Resumo', 'Percurso de Quixadá a Fortaleza.'],
  ['Detalhes', 'Embarque previsto para 19 de novembro, às 08h.'],
  ['Histórico', 'A solicitação foi registrada em 18 de novembro.'],
] as const

export function TabsDemo() {
  return <Tabs label="Informações da solicitação" items={tabs} />
}

export function StepDemo() {
  const [step, setStep] = useState(1)
  return <div className="ds-flow">
    <StepIndicator current={step} labels={['Seus dados', 'Perfil inicial']} />
    <div className="ds-row">
      <Button size="sm" variant="outline" disabled={step === 1} onClick={() => setStep(1)}>Voltar</Button>
      <Button size="sm" disabled={step === 2} onClick={() => setStep(2)}>Avançar</Button>
    </div>
    <p role="status" className="text-muv-small text-muted">Etapa {step} de 2</p>
  </div>
}

export function EmptyDemo() {
  const [show, setShow] = useState(false)
  return show
    ? <div className="ds-flow"><Alert variant="info" role="status">Um registro de exemplo foi exibido.</Alert><Button size="sm" variant="outline" onClick={() => setShow(false)}>Voltar ao estado vazio</Button></div>
    : <EmptyState title="Nenhum veículo na lista" description="Adicione um exemplo para preencher a lista."
      icon={<Package size={28} />} action={<Button size="sm" onClick={() => setShow(true)}>Adicionar exemplo</Button>} className="!px-2 !py-4" />
}

export function LoadingDemo() {
  const [loading, setLoading] = useState(true)
  const [inline, setInline] = useState(true)
  const [size, setSize] = useState<'sm' | 'md' | 'lg'>('sm')
  return <div className="ds-flow">
    <div className="ds-row">
      <Button size="sm" variant="outline" onClick={() => setLoading(!loading)}>{loading ? 'Concluir' : 'Carregar novamente'}</Button>
      <Checkbox label="Em linha" checked={inline} onChange={(event) => setInline(event.target.checked)} />
    </div>
    <Select label="Tamanho do indicador" value={size} onChange={(event) => {
      const value = event.target.value
      setSize(value === 'sm' || value === 'lg' ? value : 'md')
    }}><option value="sm">Pequeno</option><option value="md">Médio</option><option value="lg">Grande</option></Select>
    {loading ? <Loading inline={inline} size={size} message="Carregando registros…" className="!py-2" /> : <p role="status">Registros carregados.</p>}
  </div>
}

const records = [
  { id: 'F-201', mode: 'Pessoas', status: <Badge variant="success">Concluído</Badge> },
  { id: 'F-202', mode: 'Encomendas', status: <Badge variant="warning">Interrompido</Badge> },
  { id: 'F-203', mode: 'Pessoas', status: <Badge variant="info">Em execução</Badge> },
  { id: 'F-204', mode: 'Encomendas', status: <Badge variant="neutral">Cancelado</Badge> },
]

export function FilterDemo() {
  const [draft, setDraft] = useState('')
  const [applied, setApplied] = useState('')
  const items = applied ? records.filter(({ mode }) => mode.toLowerCase() === applied) : records
  return <div className="ds-flow">
    <details className="rounded-muv-card border border-border bg-surface p-3">
      <summary className="min-h-9 cursor-pointer font-semibold"><Filter size={16} className="mr-1 inline text-primary" aria-hidden="true" />Filtrar registros</summary>
      <form className="ds-flow" onSubmit={(event) => { event.preventDefault(); setApplied(draft) }}>
        <Select label="Modalidade do filtro" value={draft} onChange={(event) => setDraft(event.target.value)}><ModalityOptions /></Select>
        <div className="ds-row"><Button size="sm" type="submit">Aplicar filtros</Button><Button size="sm" variant="outline" onClick={() => { setDraft(''); setApplied('') }}>Limpar</Button></div>
      </form>
    </details>
    <p role="status" className="text-muv-small text-muted">{items.length} registros · {applied || 'Todas as modalidades'}</p>
    <ul className="ds-row">{items.map(({ id }) => <li key={id}><Badge>{id}</Badge></li>)}</ul>
  </div>
}

export function TableDemo() {
  const [state, setState] = useState('Disponível')
  return <div className="ds-flow">
    <div className="ds-row" role="group" aria-label="Estado da consulta">
      {['Disponível', 'Carregando', 'Vazio', 'Erro'].map((option) => <Button size="sm" key={option}
        variant={state === option ? 'primary' : 'outline'} aria-pressed={state === option} onClick={() => setState(option)}>{option}</Button>)}
    </div>
    {state === 'Disponível' && <DataTable caption="Fretes fictícios" columns={['Registro', 'Modalidade', 'Situação']} rows={records.slice(0, 3).map(({ id, mode, status }) => ({ id, cells: [id, mode, status] }))} />}
    {state === 'Carregando' && <Loading inline size="sm" message="Consultando fretes…" />}
    {state === 'Vazio' && <EmptyState title="Nenhum frete encontrado" className="!py-4" />}
    {state === 'Erro' && <Alert variant="danger" title="Consulta indisponível" role="status">Escolha Disponível para recarregar os dados fictícios.</Alert>}
  </div>
}

export function PaginationDemo() {
  const [page, setPage] = useState(0)
  const maxPage = records.length - 1
  return <div className="ds-flow">
    <p role="status"><strong>{records[page].id}</strong> · {records[page].mode}</p>
    <nav className="ds-row" aria-label="Páginas dos registros fictícios">
      <PreviousNext labels={['Página anterior', 'Próxima página']} iconOnly
        previous={page > 0 ? () => setPage(page - 1) : undefined}
        next={page < maxPage ? () => setPage(page + 1) : undefined}>
        <span className="text-muv-small" aria-current="page">Página {page + 1} de {records.length}</span>
      </PreviousNext>
    </nav>
  </div>
}

export function TimelineDemo() {
  return <FreightTimeline events={[
    { id: 'inicio', label: 'Frete iniciado', at: '2026-11-19T08:00:00-03:00', resources: 'Van · Registro fictício' },
    { id: 'entrega', label: 'Frete concluído', at: '2026-11-19T10:30:00-03:00', description: 'Chegada registrada no destino.' },
  ]} />
}

export function PageHeaderDemo() {
  const [details, setDetails] = useState(false)
  return <div className="ds-flow"><PageHeader headingLevel={3} eyebrow="Cliente" title="Meus fretes"
    description="Acompanhe os fretes contratados." actions={<Button size="sm" variant="outline" aria-expanded={details} onClick={() => setDetails(!details)} leftIcon={<Info size={16} />}>Sobre esta área</Button>} />
    {details && <Alert role="status">Amostra de cabeçalho com ação contextual.</Alert>}
  </div>
}

export function AvatarDemo() {
  return <div className="ds-row">
    <Avatar name="Lia Santos" size="sm" /><Avatar name="Caio Lima" /><Avatar name="" size="lg" /><Avatar name="Bia Alves" size="xl" />
  </div>
}
