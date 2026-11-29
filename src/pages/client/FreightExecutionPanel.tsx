import { useRef, useState } from 'react'
import type { FormEvent } from 'react'
import Select from '../../components/ui/Select'
import Modal from '../../components/feedback/Modal'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Checkbox from '../../components/ui/Checkbox'
import Input from '../../components/ui/Input'
import Textarea from '../../components/ui/Textarea'
import { freightActions, freightEventLabels, freightOperationalStatusLabels, isOccurrenceCategory, isTerminalFreight, occurrenceLabels } from '../../domain/freightRequest'
import type { FreightAction, FreightStatus } from '../../domain/freightRequest'
import { executeFreightAction, executionOptions, pendingFreightExecution, recoverFreightExecution } from '../../services/freightExecution'
import type { ExecutionAudience, ExecutionOperation } from '../../services/freightExecution'

const messages = {
  denied: 'Ação indisponível neste contexto.',
  invalid: 'Confira os campos obrigatórios.',
  stale: 'A revisão mudou. Confira o frete antes de confirmar novamente.',
  state: 'A ação não é permitida no estado atual do frete.',
  ineligible: 'O par vigente não atende às condições de início.',
  inconclusive: 'A avaliação do par ficou inconclusiva.',
  agreement: 'Há uma alteração de acordo pendente. Resolva a proposta antes de iniciar ou retomar.',
  clock: 'O relógio local está anterior ao último registro do frete. Confira data e horário.',
  date: 'O frete só pode iniciar na data civil contratada.',
  occupied: 'Um recurso está ocupado em outro frete iniciado.',
  conflict: 'Há conflito para um recurso na data contratada.',
  deliveryTime: 'Informe uma entrega entre o início do frete e o instante atual.',
  operationConflict: 'A identidade da operação já está associada a outro conteúdo.',
  unavailable: 'Uma fonte necessária está indisponível.',
  inconsistent: 'A coleção de fretes está inconsistente.',
  writeFailed: 'A publicação falhou. O estado anterior foi preservado.',
  indeterminate: 'A gravação ainda não foi confirmada. Consulte a operação antes de continuar.',
  missing: 'A operação não foi publicada. Confira o frete antes de tentar novamente.',
} as const

export function FreightExecutionSummary({ execution }: {
  execution: { startedAt?: string; latest?: { action: FreightAction; at: string } }
}) {
  return <>
    {execution.startedAt && <p>Início efetivo em <time dateTime={execution.startedAt}>{new Date(execution.startedAt).toLocaleString('pt-BR')}</time>.</p>}
    {execution.latest && execution.latest.action !== 'start' && <p>{freightEventLabels[execution.latest.action]} em{' '}
      <time dateTime={execution.latest.at}>{new Date(execution.latest.at).toLocaleString('pt-BR')}</time>.</p>}
  </>
}

export function FreightTimeline({ events }: {
  events: { id: string; label: string; at: string; resources?: string; description?: string }[]
}) {
  if (!events.length) return null
  return <Card className="space-y-3">
    <h2 className="font-semibold">Linha do tempo operacional</h2>
    <ol className="space-y-3">
      {events.map((event) => <li key={event.id} className="relative border-s-2 border-border ps-4 pb-2 before:absolute before:-start-[0.33rem] before:top-2 before:size-2 before:rounded-full before:bg-primary">
        <p className="font-semibold">{event.label}</p>
        <time dateTime={event.at}>{new Date(event.at).toLocaleString('pt-BR')}</time>
        {event.resources && <p>{event.resources}</p>}
        {event.description && <p>{event.description}</p>}
      </li>)}
    </ol>
  </Card>
}

type Props = {
  audience: ExecutionAudience; id: string; modality?: 'PESSOA' | 'ENCOMENDA'; date?: string
  refresh: () => void; disabled?: boolean; onPending?: (pending: boolean) => void
  onTerminal?: (status: FreightStatus) => void
}

export default function FreightExecutionPanel({ audience, id, modality, date, refresh, disabled, onPending, onTerminal }: Props) {
  const [draft, setDraft] = useState<ExecutionOperation>()
  const [pending, setPending] = useState<ExecutionOperation | undefined>(() => pendingFreightExecution(audience, id))
  const [notice, setNotice] = useState('')
  const [receipt, setReceipt] = useState<FreightStatus>()
  const [busy, setBusy] = useState(false)
  const running = useRef(false)
  const feedback = useRef<HTMLParagraphElement>(null)
  const options = executionOptions(audience, id)
  const actions = options.kind === 'ready' ? options.actions : []
  const action = draft?.action
  const requiresReason = action === 'interrupt' || action === 'cancel' || action === 'close' || action === 'resume' || action === 'occurrence'
  const cargo = action === 'finish' && modality === 'ENCOMENDA'
  const pair = options.kind === 'ready' ? options.pair : undefined
  const assessment = options.kind === 'ready' ? options.assessment : null

  function open(next: FreightAction) {
    if (options.kind !== 'ready') return
    setNotice('')
    setDraft({ id: crypto.randomUUID(), freightId: id, action: next, revision: options.revision, assignmentId: options.assignmentId,
      confirmed: false, contingency: false, declaration: false, reason: '', notes: '',
      delivery: next === 'finish' && modality === 'ENCOMENDA' ? { recipient: '', date: '', time: '' } : null })
  }

  function succeed(status: FreightStatus) {
    setReceipt(status)
    setNotice('Operação confirmada. ' + freightOperationalStatusLabels[status] + '.')
    setPending(undefined)
    onPending?.(false)
    setDraft(undefined)
    if (isTerminalFreight(status)) onTerminal?.(status)
    refresh()
    requestAnimationFrame(() => feedback.current?.focus())
  }

  async function submit(event: FormEvent) {
    event.preventDefault()
    if (!draft || running.current || disabled || pending) return
    running.current = true
    setBusy(true)
    try {
      const result = await executeFreightAction(audience, draft)
      if (result.kind === 'existing' || result.kind === 'published') {
        succeed(result.status)
        return
      }
      setNotice(messages[result.kind])
      if (result.kind === 'indeterminate') {
        setPending(pendingFreightExecution(audience, id) ?? draft)
        onPending?.(true)
        setDraft(undefined)
        requestAnimationFrame(() => feedback.current?.focus())
      } else if (result.kind === 'stale' || result.kind === 'state' || result.kind === 'denied') {
        setDraft(undefined)
        refresh()
        requestAnimationFrame(() => feedback.current?.focus())
      }
    } finally {
      running.current = false
      setBusy(false)
    }
  }

  function recover() {
    if (!pending) return
    const result = recoverFreightExecution(audience, pending)
    if (result.kind === 'existing') return succeed(result.status)
    if (result.kind === 'missing' || result.kind === 'operationConflict') {
      setPending(undefined)
      onPending?.(false)
      refresh()
    }
    setNotice(messages[result.kind])
    requestAnimationFrame(() => feedback.current?.focus())
  }

  if (!actions.length && !draft && !pending && !notice && !receipt) return null
  const contingency = options.kind === 'ready' && options.contingency && (action === 'interrupt' || action === 'close')
  return <Card className="space-y-3">
    <h2 className="font-semibold">Ações do frete</h2>
    {(actions.includes('start') || actions.includes('resume')) && assessment && <p role="status">{assessment === 'eligible'
      ? 'Par apto no recorte demonstrativo. Sem conflito de data ou ocupação ativa conhecida.' : messages[assessment]}</p>}
    <p role="status" ref={feedback} tabIndex={-1}>{!draft && (notice || (pending ? messages.indeterminate : ''))}</p>
    {pending ? <Button onClick={recover}>Consultar publicação</Button> :
      <div className="flex flex-wrap gap-2">{actions.map((kind) => <Button key={kind}
        variant={kind === 'start' || kind === 'finish' ? 'primary' : 'secondary'}
        disabled={disabled || ((kind === 'start' || kind === 'resume') && assessment !== 'eligible')} onClick={() => open(kind)}>
        {freightActions[kind].label}{options.kind === 'ready' && options.contingency && (kind === 'interrupt' || kind === 'close') && ' em contingência'}
      </Button>)}</div>}
    <Modal open={!!draft} onClose={() => setDraft(undefined)} closeDisabled={busy} title={action ? freightActions[action].label : ''}>
      {draft && <form onSubmit={(event) => void submit(event)} className="space-y-3 [overflow-wrap:anywhere]">
        {action === 'start' && <>
          {pair && <p>Par vigente na designação: {pair.driver} · {pair.vehicle} · {pair.plate}.</p>}
          {date && <p>Data contratada: {date.split('-').reverse().join('/')}.</p>}
          <p role="status">{assessment === 'eligible'
            ? 'Par apto no recorte demonstrativo. Sem conflito de data ou ocupação ativa conhecida.'
            : assessment ? messages[assessment] : 'A avaliação atual está indisponível.'}</p>
        </>}
        {action === 'occurrence' && <Select label="Categoria da ocorrência" required disabled={busy}
          value={draft.occurrenceCategory ?? ''} onChange={(e) => {
            const value = e.target.value
            setDraft({ ...draft, occurrenceCategory: isOccurrenceCategory(value) ? value : undefined })
          }}>
          <option value="">Selecione a categoria</option>
          {Object.entries(occurrenceLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </Select>}
        {requiresReason && <Textarea label={action === 'occurrence' ? 'Descrição' : 'Justificativa'} required maxLength={500} disabled={busy}
          value={draft.reason} onChange={(e) => setDraft({ ...draft, reason: e.target.value })} />}
        {cargo && draft.delivery && <fieldset disabled={busy} className="space-y-2">
          <legend className="font-semibold">Entrega declarada</legend>
          <Input label="Nome do recebedor" required maxLength={500} value={draft.delivery.recipient}
            onChange={(e) => setDraft({ ...draft, delivery: { ...draft.delivery!, recipient: e.target.value } })} />
          <Input label="Data da entrega" type="date" required value={draft.delivery.date}
            onChange={(e) => setDraft({ ...draft, delivery: { ...draft.delivery!, date: e.target.value } })} />
          <Input label="Horário da entrega" type="time" step={1} required value={draft.delivery.time}
            onChange={(e) => setDraft({ ...draft, delivery: { ...draft.delivery!, time: e.target.value } })} />
        </fieldset>}
        {(action === 'finish' || action === 'close') && <>
          <Textarea label={action === 'close' ? 'Relato operacional' : 'Observação'} maxLength={500} disabled={busy}
            value={draft.notes} onChange={(e) => setDraft({ ...draft, notes: e.target.value })} />
          <Checkbox required disabled={busy} checked={draft.declaration}
            label={action === 'close' ? 'Declaro que o serviço permaneceu incompleto.'
              : cargo ? 'Declaro que a entrega acordada foi realizada.' : 'Declaro que o deslocamento acordado foi realizado.'}
            onChange={(e) => setDraft({ ...draft, declaration: e.target.checked })} />
        </>}
        {contingency && <Checkbox label="Declaro contingência e registro a ação como gestor." required disabled={busy}
          checked={draft.contingency} onChange={(e) => setDraft({ ...draft, contingency: e.target.checked })} />}
        <Checkbox label="Confirmo esta ação." required disabled={busy} checked={draft.confirmed}
          onChange={(e) => setDraft({ ...draft, confirmed: e.target.checked })} />
        {notice && <p role="alert">{notice}</p>}
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" onClick={() => setDraft(undefined)} disabled={busy} data-modal-initial-focus>Voltar</Button>
          <Button type="submit" loading={busy} disabled={disabled || ((action === 'start' || action === 'resume') && assessment !== 'eligible')}>Confirmar</Button>
        </div>
      </form>}
    </Modal>
  </Card>
}
