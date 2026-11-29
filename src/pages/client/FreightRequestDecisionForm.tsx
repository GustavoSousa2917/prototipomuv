import { useShowcaseVariant } from '../../dev/useShowcaseVariant'
import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Textarea from '../../components/ui/Textarea'
import { responseReasonLimit } from '../../domain/freightRequest'
import type { ClientDecisionKind } from '../../domain/freightRequest'
import { formatTariffAmount } from '../../domain/tariff'
import { decideFreightRequest, recoverFreightDecision } from '../../services/freightRequestDecisions'
import type { DecisionOperation } from '../../services/freightRequestDecisions'
import type { FreightRequestDetail } from '../../services/freightRequestQueries'

const labels = { confirmed: 'Confirmar contratação', declined: 'Recusar condições', closed: 'Encerrar solicitação' }

const messages = {
  denied: 'A sessão atual não está autorizada.',
  invalid: 'Confira os dados da decisão.',
  stale: 'A solicitação mudou. Confira o estado atualizado antes de decidir.',
  impeded: 'Esta decisão não é permitida no estado atual.',
  ineligible: 'As condições atuais impedem a contratação.',
  selfContracting: 'A relação atual entre cliente e prestador impede a contratação.',
  unavailable: 'Uma fonte obrigatória está indisponível.',
  inconsistent: 'A coleção está inconsistente.',
  divergent: 'A fonte legada foi alterada.',
  operationConflict: 'O identificador da operação está associado a outro conteúdo.',
  writeFailed: 'A gravação falhou. Você pode tentar novamente.',
  indeterminate: 'Não foi possível confirmar a gravação. Consulte o resultado antes de tentar outra ação.',
} as const

export default function FreightRequestDecisionForm({ item, clientId, pending, setPending, refresh }: {
  item: FreightRequestDetail; clientId: string; pending?: DecisionOperation
  setPending: (operation?: DecisionOperation) => void; refresh: () => void
}) {
  const showContract = useShowcaseVariant() === 'contract'
  const [operation, setOperation] = useState<DecisionOperation | undefined>(() =>
    showContract && item.status === 'awaitingClientDecision' ? {
      id: crypto.randomUUID(), requestId: item.id, expectedRevision: item.revision,
      responseId: item.responseId, kind: 'confirmed', cents: item.response?.cents ?? null, reason: '',
    } : undefined)
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState('')
  const running = useRef(false)
  const heading = useRef<HTMLHeadingElement>(null)
  const status = useRef<HTMLParagraphElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  useEffect(() => { heading.current?.focus() }, [operation?.id])
  const actions: ClientDecisionKind[] = item.status === 'awaitingClientDecision' ? ['confirmed', 'declined', 'closed']
    : item.status === 'awaitingProviderResponse' ? ['closed'] : []

  async function submit(event: FormEvent) {
    event.preventDefault()
    if (!operation || running.current || pending) return
    if (operation.expectedRevision !== item.revision || operation.responseId !== item.responseId) {
      setOperation(undefined)
      setNotice(messages.stale)
      status.current?.focus()
      return
    }
    running.current = true
    setBusy(true)
    const outcome = await decideFreightRequest(clientId, operation)
    running.current = false
    setBusy(false)
    if (outcome.kind === 'published' || outcome.kind === 'existing') {
      setNotice(outcome.freightId ? 'Contratação confirmada.' : 'Decisão registrada.')
      setOperation(undefined)
      refresh()
    } else {
      if (outcome.kind === 'indeterminate') setPending(operation)
      if (outcome.kind === 'stale' || outcome.kind === 'impeded' || outcome.kind === 'denied') {
        setOperation(undefined)
        refresh()
      }
      setNotice(messages[outcome.kind])
    }
    status.current?.focus()
  }

  function recover() {
    if (!pending) return
    const outcome = recoverFreightDecision(clientId, pending)
    if (outcome.kind === 'existing' || outcome.kind === 'missing' || outcome.kind === 'operationConflict') {
      setPending(undefined)
      setOperation(undefined)
      setNotice(outcome.kind === 'existing' ? outcome.freightId ? 'Contratação confirmada.' : 'Decisão registrada.'
        : outcome.kind === 'missing' ? 'A operação não foi publicada. Confira a solicitação antes de tentar novamente.' : messages.operationConflict)
      refresh()
    } else setNotice(messages[outcome.kind])
    status.current?.focus()
  }

  if (!actions.length && !pending && !notice) return null
  return <Card className="space-y-3">
    <p ref={status} role="status" tabIndex={-1}>{busy ? 'Verificando e registrando a decisão…' : notice || (pending ? messages.indeterminate : '')}</p>
    {pending ? <Button onClick={recover}>Consultar operação</Button> : <>
      <div className="flex flex-wrap gap-2">
        {actions.map((kind) => <Button key={kind} variant={kind === 'confirmed' ? 'primary' : 'outline'}
          disabled={busy} aria-pressed={operation?.kind === kind}
          onClick={(event) => {
            trigger.current = event.currentTarget
            setNotice('')
            setOperation({ id: crypto.randomUUID(), requestId: item.id, expectedRevision: item.revision,
              responseId: item.responseId, kind, cents: kind === 'confirmed' ? item.response?.cents ?? null : null, reason: '' })
          }}>{labels[kind]}</Button>)}
      </div>
      {operation && actions.includes(operation.kind) && <form onSubmit={submit} className="space-y-3">
        <h2 ref={heading} tabIndex={-1} className="font-semibold">{labels[operation.kind]}</h2>
        {operation.kind === 'confirmed' && operation.cents !== null ? <>
          <p>Valor a contratar de <strong>R$ {formatTariffAmount(operation.cents)}</strong>.</p>
          <p>Disponibilidade não verificada. Os recursos operacionais ainda não foram designados.</p>
        </> : <Textarea label="Justificativa opcional" maxLength={responseReasonLimit} value={operation.reason} disabled={busy}
          onChange={(event) => setOperation({ ...operation, reason: event.target.value })} />}
        <div className="flex flex-wrap gap-2">
          <Button type="submit" loading={busy}>{operation.kind === 'confirmed' ? 'Contratar pelo valor apresentado'
            : operation.kind === 'declined' ? 'Registrar recusa' : 'Confirmar encerramento'}</Button>
          <Button variant="outline" disabled={busy} onClick={() => { setOperation(undefined); trigger.current?.focus() }}>Voltar</Button>
        </div>
      </form>}
    </>}
  </Card>
}
