import { FreightStatusBadge, RequestStatusBadge } from '../../components/common/FreightStatusBadge'
import { CardAmount, CardRoute } from '../../components/common/CardContent'
import { ClipboardList, Truck } from 'lucide-react'
import CardHeading from '../../components/common/CardHeading'
import Badge from '../../components/ui/Badge'
import { pendingFreightExecution } from '../../services/freightExecution'
import { canAssignFreight, isTerminalFreight } from '../../domain/freightRequest'
import FreightExecutionPanel, { FreightExecutionSummary, FreightTimeline } from './FreightExecutionPanel'
import { useFreightRefresh } from './useFreightRefresh'
import OperationalResources from './OperationalResources'
import { vehicleRoutes, serviceRegionRoutes, driverProfessionalRoute, environmentRoutes } from '../../constants/environmentRoutes'
import FreightAftercarePanel from './FreightAftercarePanel'
import FreightAssignmentPanel from './FreightAssignmentPanel'
import type { AssignmentOperation } from '../../services/freightAssignments'
import { useEffect, useReducer, useRef, useState } from 'react'
import { Link, useParams } from 'react-router'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import { contractedFreightRoutes, freightRequestRoutes } from '../../constants/environmentRoutes'
import { useAuth } from '../../contexts/authContext'
import { freightOperationalStatusLabels, freightRequestStatusLabels, responseLabels } from '../../domain/freightRequest'
import FreightRequestDecisionForm from './FreightRequestDecisionForm'
import type { DecisionOperation } from '../../services/freightRequestDecisions'
import { listContractedFreights, readContractedFreight } from '../../services/freightRequestQueries'
import FreightRequestResponseForm from './FreightRequestResponseForm'
import type { ResponseOperation } from '../../services/freightRequestResponses'
import { contextKey } from '../../domain/accountAccess'
import { formatTariffAmount } from '../../domain/tariff'
import { vehicleTypes } from '../../domain/vehicle'
import { listClientFreightRequests, listProviderFreightRequests, readClientFreightRequest,
  readProviderFreightRequest } from '../../services/freightRequestQueries'
import type { FreightRequestDetail, FreightRequestListItem, RequestAudience } from '../../services/freightRequestQueries'
import { Detail, FreightNeedSummary } from './FreightNeedSummary'

const linkStyle = 'inline-block font-semibold text-primary underline underline-offset-4'
const pairedFacts = 'grid gap-x-3 gap-y-2 [grid-template-columns:repeat(auto-fit,minmax(min(100%,max(8.5rem,calc((100%_-_0.75rem)/2))),1fr))]'
const providerLabels = { autonomous: 'Prestador autônomo', company: 'Empresa', cooperative: 'Cooperativa' }
const currency = (cents: number) => 'R$ ' + formatTariffAmount(cents)
const civilDate = (date: string) => date.split('-').reverse().join('/')
const dateTime = (instant: string) => new Date(instant).toLocaleString('pt-BR')
const endpoint = (point: FreightRequestListItem['origin']) => `${point.label} · ${point.municipality}/${point.uf}`

function RequestFacts({ item, showRequestedDate = false }: { item: FreightRequestListItem; showRequestedDate?: boolean }) {
  return <dl className="grid gap-x-3 gap-y-2 [grid-template-columns:repeat(auto-fit,minmax(min(100%,max(9rem,calc((100%_-_1.5rem)/3))),1fr))]">
    {item.recipient && <Detail label="Prestador destinatário">{item.recipient.name} · {providerLabels[item.recipient.kind]}</Detail>}
    <Detail label="Data de envio"><time dateTime={item.sentAt}>{dateTime(item.sentAt)}</time></Detail>
    <Detail label="Categoria">{vehicleTypes[item.category]}</Detail>
    <Detail label="Estimativa inicial">{currency(item.cents)}</Detail>
    <Detail label="Modalidade">{item.modality === 'PESSOA' ? 'Pessoas' : 'Encomendas'}</Detail>
    {showRequestedDate && <Detail label="Data pretendida"><time dateTime={item.requestedDate}>{civilDate(item.requestedDate)}</time></Detail>}
  </dl>
}

function RequestDetail({ item }: { item: FreightRequestDetail }) {
  const places = item.modality === 'PESSOA' ? { origin: 'Embarque', destination: 'Desembarque' }
    : { origin: 'Coleta', destination: 'Entrega' }
  return <>
    <Card className="space-y-3">
      <CardHeading icon={item.freight ? Truck : ClipboardList}
        title={`${item.freight ? 'Frete' : 'Solicitação'} de ${item.modality === 'PESSOA' ? 'pessoas' : 'encomendas'}`}
        status={<Badge variant="info">{item.freight ? 'Frete contratado · ' + freightOperationalStatusLabels[item.freight.status] + '.' : freightRequestStatusLabels[item.status] + '.'}</Badge>} />
      <CardRoute origin={endpoint(item.origin)} destination={endpoint(item.destination)} />
      <RequestFacts item={item} showRequestedDate />
      <dl className={pairedFacts}>
        {item.clientName && <Detail label="Cliente">{item.clientName}</Detail>}
        <Detail label="Valor mínimo histórico">{currency(item.estimate.minimumFareCents)}</Detail>
        <Detail label="Valor por quilômetro histórico">{currency(item.estimate.ratePerKilometerCents)}</Detail>
      </dl>
      {item.freight && <dl className={pairedFacts}>
        <Detail label="Valor vigente"><CardAmount>{currency(item.freight.cents)}</CardAmount></Detail>
        <Detail label="Data da contratação"><time dateTime={item.freight.at}>{dateTime(item.freight.at)}</time></Detail>
      </dl>}
      <p>Disponibilidade não verificada. {item.freight
        ? isTerminalFreight(item.freight.status) ? 'Recursos liberados dos controles operacionais.'
          : item.freight.status === 'AGUARDANDO_DESIGNACAO' ? 'Os recursos operacionais ainda não foram designados.'
            : 'Recursos operacionais designados.'
        : 'Nenhum frete contratado. Nenhum recurso reservado ou designado.'}</p>
    </Card>
    <FreightNeedSummary heading="h2" showRoute={false} need={item.need} meters={item.estimate.meters}
      endpoints={{ origin: endpoint(item.origin), destination: endpoint(item.destination) }} />
    {(['origin', 'destination'] as const).map((key) => {
      const { reference, instructions } = item.operational[key]
      return (reference || instructions) && <Card key={key} className="space-y-2">
        <h2 className="font-semibold">{places[key]}</h2>
        <dl className="space-y-2">
          {reference && <Detail label="Referência do local">{reference}</Detail>}
          {instructions && <Detail label="Instruções de acesso">{instructions}</Detail>}
        </dl>
      </Card>
    })}
    <p>{item.modality === 'PESSOA' ? 'Acomodação da bagagem depende de confirmação.'
      : 'Acomodação física da encomenda depende de confirmação.'}</p>
    <Card className="space-y-2">
      <h2 className="font-semibold">Histórico</h2>
      <ol className="space-y-2">
        <li>Solicitação enviada em <time dateTime={item.sentEventAt}>{dateTime(item.sentEventAt)}</time>.</li>
        {item.response && <li>
          <strong>{responseLabels[item.response.kind]}</strong>
          <p><time dateTime={item.response.at}>{dateTime(item.response.at)}</time></p>
          {item.response.cents !== null && <p>Valor da resposta de {currency(item.response.cents)}.</p>}
          {item.response.reason && <p className="whitespace-pre-wrap">Justificativa: {item.response.reason}</p>}
        </li>}
        {item.decision && <li>
          <strong>{{ confirmed: 'Contratação confirmada', declined: 'Condições recusadas pelo cliente', closed: 'Solicitação encerrada pelo cliente' }[item.decision.kind]}</strong>
          <p><time dateTime={item.decision.at}>{dateTime(item.decision.at)}</time></p>
          {item.decision.reason && <p className="whitespace-pre-wrap">{item.decision.reason}</p>}
        </li>}
        {item.freight && <li>Frete criado em <time dateTime={item.freight.at}>{dateTime(item.freight.at)}</time>.</li>}
      </ol>
    </Card>
  </>
}

const messages = {
  denied: 'A consulta exige uma conta autorizada no contexto adequado.',
  divergent: 'A fonte legada foi alterada após a transição. A consulta está suspensa.',
  inconsistent: 'A coleção de solicitações está inconsistente.',
  unavailable: 'A fonte da consulta está indisponível.',
  notFound: 'Solicitação não encontrada ou indisponível neste contexto.',
} as const

export default function FreightRequestsPage({ audience, freightOnly = false }: { audience: RequestAudience; freightOnly?: boolean }) {
  const { solicitacaoId, freteId } = useParams()
  const detailId = freightOnly ? freteId : solicitacaoId
  const { access, user } = useAuth()
  const active = access?.activeContext
  const activeKey = active && contextKey(active)
  const [, refresh] = useReducer((value: number) => value + 1, 0)
  const heading = useRef<HTMLHeadingElement>(null)
  const scopeKey = JSON.stringify([audience, solicitacaoId, activeKey, user?.id])
  const [uncertain, setUncertain] = useState<{ scope: string; operation: ResponseOperation }>()
  const pending = uncertain?.scope === scopeKey ? uncertain.operation : undefined
  const [uncertainDecision, setUncertainDecision] = useState<Record<string, DecisionOperation | undefined>>({})
  const [pendingAssignments, setPendingAssignments] = useState<Record<string, AssignmentOperation | undefined>>({})
  const [executionPending, setExecutionPending] = useState<string>()
  const assignmentKey = JSON.stringify([audience, freteId, activeKey, user?.id])
  const requestPath = freightRequestRoutes[audience]
  const freightPath = contractedFreightRoutes[audience]
  const listPath = freightOnly ? freightPath : requestPath
  const isClient = audience === 'client'
  const result = freightOnly ? freteId ? readContractedFreight(audience, freteId) : listContractedFreights(audience)
    : solicitacaoId === undefined
    ? isClient ? listClientFreightRequests() : listProviderFreightRequests(audience)
    : isClient ? readClientFreightRequest(solicitacaoId) : readProviderFreightRequest(audience, solicitacaoId)

  useEffect(() => {
    heading.current?.focus()
  }, [audience, detailId, freightOnly, result.kind, activeKey, user?.id])

  useFreightRefresh(refresh)

  const title = freightOnly ? detailId ? 'Detalhe do frete' : isClient ? 'Meus fretes' : 'Fretes contratados'
    : detailId ? 'Detalhe da solicitação' : isClient ? 'Minhas solicitações' : 'Solicitações recebidas'
  return <section className="mx-auto w-full max-w-5xl space-y-4 [overflow-wrap:anywhere]">
    <h1 ref={heading} tabIndex={-1} className="text-muv-h1 font-bold">{title}</h1>
    {detailId && <Link className={linkStyle} to={listPath}>{freightOnly ? 'Voltar aos fretes' : 'Voltar às solicitações'}</Link>}
    {result.kind !== 'ready' ? <Card className="space-y-3">
      <p role="status">{freightOnly && result.kind === 'notFound' ? 'Frete não encontrado ou indisponível neste contexto.' : messages[result.kind]}</p>
      {(result.kind === 'inconsistent' || result.kind === 'unavailable' || result.kind === 'divergent') &&
        <Button onClick={refresh}>Tentar novamente</Button>}
    </Card> : <>
      {result.contextLabel && <p><strong>Contexto ativo:</strong> {result.contextLabel}</p>}
      {Array.isArray(result.data) ? result.data.length === 0 ? <Card className="space-y-3">
        <p role="status">{freightOnly ? 'Nenhum frete contratado neste contexto.' : isClient ? 'Você ainda não enviou solicitações.' : 'Nenhuma solicitação recebida neste contexto.'}</p>
        {isClient && <Link className={linkStyle} to="/cliente/solicitar-frete">Iniciar nova necessidade</Link>}
      </Card> : <>
        <p role="status">{result.data.length} {freightOnly ? result.data.length === 1 ? 'frete' : 'fretes'
          : result.data.length === 1 ? 'solicitação' : 'solicitações'}</p>
        <ul className="space-y-3">
          {result.data.map((item) => <li key={item.id}>
            <Card className="space-y-3">
              <CardHeading icon={freightOnly ? Truck : ClipboardList}
                title={`${freightOnly ? 'Frete' : 'Solicitação'} de ${item.modality === 'PESSOA' ? 'pessoas' : 'encomendas'}`}
                meta={<>Data pretendida · <time dateTime={item.requestedDate}>{civilDate(item.requestedDate)}</time></>}
                status={freightOnly && item.freight ? <FreightStatusBadge status={item.freight.status} /> : <RequestStatusBadge status={item.status} />} />
              <CardRoute origin={endpoint(item.origin)} destination={endpoint(item.destination)} />
              <RequestFacts item={item} />
              {freightOnly && item.freight && <dl className={pairedFacts}>
                <Detail label="Contraparte">{item.counterpart}</Detail>
                <Detail label="Contratado em"><time dateTime={item.freight.at}>{dateTime(item.freight.at)}</time></Detail>
                <Detail label="Valor vigente"><CardAmount>{currency(item.freight.cents)}</CardAmount></Detail>
              </dl>}
              {freightOnly && isClient && item.resource && <OperationalResources resource={item.resource} status={item.freight?.status} />}
              <Link className={linkStyle} to={listPath + '/' + (freightOnly ? item.freight?.id : item.id)}
                aria-label={freightOnly ? `Ver frete ${item.freight?.id}` : `Ver solicitação ${item.id}`}>
                {freightOnly ? 'Ver frete' : 'Ver solicitação'}
              </Link>
            </Card>
          </li>)}
        </ul>
      </> : <>
        <details className="text-muv-small text-muted">
          <summary>Identificador do registro</summary>
          <p>{freightOnly ? result.data.freight?.id : result.data.id}</p>
        </details>
        <RequestDetail item={result.data} />
        {freightOnly && result.data.freight && <FreightAftercarePanel audience={audience} id={result.data.freight.id} refresh={refresh} />}
        {freightOnly && result.data.freight && result.data.operationalResult && <Card className="space-y-2">
          <h2 className="font-semibold">Registro operacional</h2>
          <FreightExecutionSummary execution={result.data.freight.execution} />
          {result.data.operationalResult.recipient && <p>Entrega declarada a {result.data.operationalResult.recipient}
            {' em '}{result.data.operationalResult.deliveryDate?.split('-').reverse().join('/')}
            {' às '}{result.data.operationalResult.deliveryTime}.</p>}
        </Card>}
        {result.data.timeline && <FreightTimeline events={result.data.timeline} />}
        {freightOnly && result.data.resource && <Card className="space-y-2">
          <h2 className="font-semibold">Identificação dos recursos</h2>
          <OperationalResources resource={result.data.resource} provider={!isClient} status={result.data.freight?.status} />
          {audience !== 'client' && <div className="flex flex-wrap gap-3">
            <Link className={linkStyle} to={vehicleRoutes[audience]}>Gerenciar veículos</Link>
            <Link className={linkStyle} to={serviceRegionRoutes[audience]}>Regiões de atendimento</Link>
            {audience !== 'autonomous' && <Link className={linkStyle} to={environmentRoutes[audience] + '/motoristas'}>Gerenciar motoristas</Link>}
            {audience === 'autonomous' && <Link className={linkStyle} to={driverProfessionalRoute}>Perfil profissional</Link>}
            <Link className={linkStyle} to={environmentRoutes[audience] + '/autorizacoes'}>Autorizações</Link>
          </div>}
        </Card>}
        {freightOnly && audience !== 'client' && result.data.freight
          && executionPending !== assignmentKey && (!freteId || !pendingFreightExecution(audience, freteId))
          && canAssignFreight(result.data.freight.status) &&
          <FreightAssignmentPanel key={assignmentKey} audience={audience} freight={result.data.freight} refresh={refresh}
            pending={pendingAssignments[assignmentKey]}
            setPending={(operation) => setPendingAssignments((current) => ({ ...current, [assignmentKey]: operation }))} />}
        <div className="flex flex-wrap gap-4">
          {freightOnly && <Link className={linkStyle} to={requestPath + '/' + result.data.id}>Ver solicitação de origem</Link>}
          {!freightOnly && result.data.freight &&
            <Link className={linkStyle} to={freightPath + '/' + result.data.freight.id}>Ver frete contratado</Link>}
          {!freightOnly && result.data.canRetry &&
            <Link className={linkStyle} to={'/cliente/solicitar-frete?tentativa=' + result.data.id}>Iniciar nova tentativa</Link>}
          {!freightOnly && result.data.previousAttemptId &&
            <Link className={linkStyle} to={requestPath + '/' + result.data.previousAttemptId}>Ver tentativa anterior</Link>}
          {!freightOnly && result.data.nextAttemptId &&
            <Link className={linkStyle} to={requestPath + '/' + result.data.nextAttemptId}>Ver tentativa seguinte</Link>}
        </div>
        {!freightOnly && isClient && user && <FreightRequestDecisionForm key={scopeKey}
          item={result.data} clientId={user.id} refresh={refresh} pending={uncertainDecision[scopeKey]}
          setPending={(operation) => setUncertainDecision((current) => ({ ...current, [scopeKey]: operation }))} />}
        {!freightOnly && audience !== 'client' && <FreightRequestResponseForm key={scopeKey}
          audience={audience} item={result.data} refresh={refresh} pending={pending}
          setPending={(operation) => setUncertain(operation ? { scope: scopeKey, operation } : undefined)} />}
      </>}
    </>}
    {freightOnly && freteId && <FreightExecutionPanel key={assignmentKey} audience={audience} id={freteId}
      modality={result.kind === 'ready' && !Array.isArray(result.data) ? result.data.modality : undefined}
      date={result.kind === 'ready' && !Array.isArray(result.data) ? result.data.requestedDate : undefined}
      refresh={refresh} disabled={!!pendingAssignments[assignmentKey]}
      onPending={(pending) => setExecutionPending(pending ? assignmentKey : undefined)} />}
  </section>
}
