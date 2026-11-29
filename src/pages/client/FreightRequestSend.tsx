import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router'
import { freightRequestRoutes } from '../../constants/environmentRoutes'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Textarea from '../../components/ui/Textarea'
import { emptyOperationalDetails, operationalLimits, freightOperationalStatusLabels, freightRequestStatusLabels } from '../../domain/freightRequest'
import type { FreightRequest, OperationalDetails, OperationalPoint } from '../../domain/freightRequest'
import type { NeedDraft } from '../../domain/freightNeed'
import { formatTariffAmount } from '../../domain/tariff'
import { vehicleTypes } from '../../domain/vehicle'
import { checkFreightRequestRecipient, recoverFreightRequest, sendFreightRequest } from '../../services/freightRequests'
import type { SendOperation } from '../../services/freightRequests'
import type { SearchCandidate, SearchResult } from '../../services/providerSearch'
import { NeedSummary, ProviderCard, QuoteConfirmation } from './ProviderSearchResults'

function pointNames(modality: FreightRequest['modality']) {
  return modality === 'PESSOA' ? { origin: 'Embarque', destination: 'Desembarque' }
    : { origin: 'Coleta', destination: 'Entrega' }
}

const failureMessages = {
  denied: 'O envio exige uma sessão válida no contexto Cliente.',
  invalid: 'Confira os dados da solicitação e volte à revisão se necessário.',
  unavailable: 'Uma fonte obrigatória está indisponível. Tente novamente.',
  collectionUnavailable: 'A coleção de solicitações está indisponível ou inconsistente. Tente novamente.',
  selfContracting: 'Este prestador pertence à sua conta ou está sob sua responsabilidade. Volte à comparação para escolher outro.',
  operationConflict: 'A identidade desta operação já está associada a outro conteúdo. Volte à revisão antes de tentar novamente.',
  retryConflict: 'A tentativa de referência deixou de ser a mais recente ou a necessidade já foi contratada.',
  retryRecipient: 'Após uma recusa, escolha outro prestador.',
  writeFailed: 'A gravação falhou e nenhum registro foi publicado nesta operação. Tente novamente.',
  indeterminate: 'Não foi possível confirmar a gravação. Consulte o resultado da operação antes de tentar outro envio.',
} as const

const rejectionMessages = {
  denied: failureMessages.denied,
  invalid: 'A necessidade deixou de ser válida. Confira os campos e a data pretendida.',
  distanceError: 'O percurso não pôde ser validado. Confira os pontos ao voltar à revisão.',
  unavailable: failureMessages.unavailable,
  inconclusive: 'A elegibilidade do prestador ficou inconclusiva. Tente novamente ou volte à comparação.',
  estimateUnavailable: 'A estimativa vigente ficou indisponível. Tente novamente ou volte à comparação.',
  ineligible: 'O prestador perdeu a elegibilidade para esta necessidade. Volte à comparação e atualize a pesquisa.',
} as const

export function FreightRequestSend({ userId, needId, previousAttemptId, initialOperational, draft, selected, result, back, published }: {
  userId: string; needId: string; previousAttemptId?: string; initialOperational?: OperationalDetails; draft: NeedDraft; selected: SearchCandidate; result: SearchResult
  back: () => void; published: (request: FreightRequest, recovered: boolean) => void
}) {
  const [operational, setOperational] = useState(initialOperational ?? emptyOperationalDetails)
  const [accepted, setAccepted] = useState({ candidate: selected, result })
  const [changed, setChanged] = useState<typeof accepted>()
  const [recipient, setRecipient] = useState(() => checkFreightRequestRecipient(userId, selected.provider).kind)
  const [frozen, setFrozen] = useState<SendOperation>()
  const [uncertain, setUncertain] = useState(false)
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const running = useRef(false)
  const title = useRef<HTMLHeadingElement>(null)
  const names = pointNames(accepted.result.need.modality)
  useEffect(() => { title.current?.focus() }, [])

  function edit(point: keyof OperationalDetails, field: keyof OperationalPoint, value: string) {
    setOperational((previous) => ({ ...previous, [point]: { ...previous[point], [field]: value } }))
    setFrozen(undefined)
  }

  async function send(event: FormEvent) {
    event.preventDefault()
    if (running.current || uncertain || changed || recipient !== 'allowed') return
    running.current = true
    setBusy(true)
    setMessage('')
    const { provider, category, modality, estimate: { meters, cents, currency } } = accepted.candidate
    const operation = frozen ?? {
      id: crypto.randomUUID(), needId, previousAttemptId, draft, operational,
      selection: { provider, category, modality }, accepted: { meters, cents, currency },
    }
    setFrozen(operation)
    try {
      const outcome = await sendFreightRequest(userId, operation)
      if (outcome.kind === 'published' || outcome.kind === 'existing' || outcome.kind === 'activeConflict') {
        published(outcome.request, outcome.kind === 'activeConflict')
      } else if (outcome.kind === 'changed') {
        setChanged({ candidate: outcome.candidate, result: outcome.result })
        setFrozen(undefined)
        setMessage('Confira os novos termos. Após aceitar, envie a solicitação novamente.')
      } else if (outcome.kind === 'rejected') {
        setMessage(rejectionMessages[outcome.reason])
      } else {
        if (outcome.kind === 'indeterminate') setUncertain(true)
        if (outcome.kind === 'selfContracting') setRecipient(outcome.kind)
        setMessage(failureMessages[outcome.kind])
      }
    } finally {
      running.current = false
      setBusy(false)
    }
  }

  function recover() {
    if (!frozen) return
    const outcome = recoverFreightRequest(userId, { operation: frozen })
    if (outcome.kind === 'existing') published(outcome.request, true)
    else if (outcome.kind === 'missing') {
      setUncertain(false)
      setMessage('Nenhuma gravação desta operação foi localizada. Agora é possível tentar enviar novamente.')
      title.current?.focus()
    } else setMessage('A gravação segue sem confirmação. Verifique a sessão e tente consultar novamente.')
  }

  return <div className="space-y-4 [overflow-wrap:anywhere]">
    <h1 ref={title} tabIndex={-1} className="text-muv-h1 font-bold">Preparar envio da solicitação</h1>
    <p role="status">{busy ? 'Verificando e registrando a solicitação…' : message
      || (recipient === 'allowed' ? '' : failureMessages[recipient])}</p>
    <NeedSummary result={accepted.result} heading="h2" />
    <ProviderCard candidate={accepted.candidate} />
    <p>{accepted.result.need.modality === 'PESSOA'
      ? 'Acomodação da bagagem depende de confirmação.' : 'Acomodação física da encomenda depende de confirmação.'}</p>
    {recipient === 'allowed' && <form onSubmit={send} className="space-y-4" aria-busy={busy}>
      <Card className="grid gap-4 sm:grid-cols-2">
        {(['origin', 'destination'] as const).map((point) => <fieldset key={point} disabled={busy || uncertain || !!changed} className="min-w-0 space-y-3">
          <legend className="font-semibold">Ponto de {names[point].toLowerCase()}</legend>
          <Textarea label={`Referência de ${names[point].toLowerCase()} (opcional)`} rows={2}
            value={operational[point].reference} maxLength={operationalLimits.reference}
            onChange={(event) => edit(point, 'reference', event.target.value)} />
          <Textarea label={`Instruções de ${names[point].toLowerCase()} (opcional)`} rows={2}
            value={operational[point].instructions} maxLength={operationalLimits.instructions}
            onChange={(event) => edit(point, 'instructions', event.target.value)} />
        </fieldset>)}
      </Card>
      <p>Use referências fictícias. Ao enviar, o destinatário poderá consultar os dados da solicitação. O envio ainda não é uma contratação.</p>
      <Button type="submit" loading={busy} disabled={uncertain || !!changed}>Enviar solicitação</Button>
    </form>}
    {changed && <QuoteConfirmation previous={accepted.candidate} current={changed.candidate}
      confirm={() => {
        setAccepted(changed)
        setChanged(undefined)
        setMessage('Termos aceitos. Use Enviar solicitação para concluir.')
        title.current?.focus()
      }}
      cancel={back} cancelLabel="Voltar à revisão" />}
    <div className="flex flex-wrap gap-2">
      {uncertain && <Button onClick={recover}>Consultar resultado do envio</Button>}
      {recipient === 'unavailable' && <Button onClick={() => setRecipient(checkFreightRequestRecipient(userId, selected.provider).kind)}>Verificar destinatário</Button>}
      {!changed && <Button variant="outline" disabled={busy || uncertain} onClick={back}>Voltar à revisão</Button>}
    </div>
  </div>
}

export function FreightRequestReceipt({ request, recovered, start }: {
  request: FreightRequest; recovered: boolean; start: () => void
}) {
  const title = useRef<HTMLHeadingElement>(null)
  useEffect(() => { title.current?.focus() }, [])
  const label = ({ label, municipality, uf }: FreightRequest['origin']) => `${label} · ${municipality}/${uf}`
  const names = pointNames(request.modality)
  return <div className="space-y-4 [overflow-wrap:anywhere]">
    <h1 ref={title} tabIndex={-1} className="text-muv-h1 font-bold">{recovered ? 'Solicitação já enviada' : 'Solicitação enviada'}</h1>
    <Card className="space-y-2">
      <p role="status" className="font-semibold">{freightRequestStatusLabels[request.status]}.</p>
      <dl className="grid gap-3 sm:grid-cols-2">
        <div><dt>Identificação</dt><dd>{request.id}</dd></div>
        <div><dt>Prestador destinatário</dt><dd>{request.recipientName}</dd></div>
        <div><dt>Categoria</dt><dd>{vehicleTypes[request.category]}</dd></div>
        <div><dt>Data de envio</dt><dd>{new Date(request.createdAt).toLocaleString('pt-BR')}</dd></div>
        <div><dt>Estimativa inicial</dt><dd>R$ {formatTariffAmount(request.estimate.cents)}</dd></div>
      </dl>
      <p>Disponibilidade não verificada. {request.freight ? 'Frete contratado. ' + freightOperationalStatusLabels[request.freight.status] + '.' : 'Ainda não existe contratação.'}</p>
    </Card>
    <NeedSummary heading="h2" result={{ need: request.need, route: request.estimate }}
      endpoints={{ origin: label(request.origin), destination: label(request.destination) }} />
    {(['origin', 'destination'] as const).map((point) => {
      const { reference, instructions } = request.operational[point]
      return (reference || instructions) && <Card key={point} className="space-y-2">
        <h2 className="font-semibold">{names[point]}</h2>
        {reference && <p>Referência: {reference}</p>}
        {instructions && <p className="whitespace-pre-wrap">Instruções: {instructions}</p>}
      </Card>
    })}
    <div className="flex flex-wrap items-center gap-4">
      <Link className="font-semibold text-primary underline" to={freightRequestRoutes.client + '/' + request.id}>Ver solicitação</Link>
      <Link className="font-semibold text-primary underline" to={freightRequestRoutes.client}>Minhas solicitações</Link>
      <Button onClick={start}>Iniciar nova necessidade</Button>
    </div>
  </div>
}
