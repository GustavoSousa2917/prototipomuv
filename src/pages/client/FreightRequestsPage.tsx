import { useEffect, useReducer, useRef, useState } from 'react'
import { Link, useParams } from 'react-router'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import { freightRequestRoutes } from '../../constants/environmentRoutes'
import { useAuth } from '../../contexts/authContext'
import { freightRequestStatusLabels, responseLabels } from '../../domain/freightRequest'
import FreightRequestResponseForm from './FreightRequestResponseForm'
import type { ResponseOperation } from '../../services/freightRequestResponses'
import { contextKey } from '../../domain/accountAccess'
import { formatTariffAmount } from '../../domain/tariff'
import { vehicleTypes } from '../../domain/vehicle'
import { listClientFreightRequests, listProviderFreightRequests, readClientFreightRequest,
  readProviderFreightRequest, requestQueryStorageKeys } from '../../services/freightRequestQueries'
import type { FreightRequestDetail, FreightRequestListItem, RequestAudience } from '../../services/freightRequestQueries'
import { Detail, FreightNeedSummary } from './FreightNeedSummary'

const linkStyle = 'inline-block font-semibold text-primary underline underline-offset-4'
const providerLabels = { autonomous: 'Prestador autônomo', company: 'Empresa', cooperative: 'Cooperativa' }
const currency = (cents: number) => 'R$ ' + formatTariffAmount(cents)
const civilDate = (date: string) => date.split('-').reverse().join('/')
const dateTime = (instant: string) => new Date(instant).toLocaleString('pt-BR')
const endpoint = (point: FreightRequestListItem['origin']) => `${point.label} · ${point.municipality}/${point.uf}`

function RequestFacts({ item, showNeed = false }: { item: FreightRequestListItem; showNeed?: boolean }) {
  return <dl className="grid gap-3 sm:grid-cols-2">
    {item.recipient && <Detail label="Prestador destinatário">{item.recipient.name} · {providerLabels[item.recipient.kind]}</Detail>}
    <Detail label="Data de envio"><time dateTime={item.sentAt}>{dateTime(item.sentAt)}</time></Detail>
    <Detail label="Categoria">{vehicleTypes[item.category]}</Detail>
    <Detail label="Estimativa inicial">{currency(item.cents)}</Detail>
    {showNeed && <>
      <Detail label="Modalidade">{item.modality === 'PESSOA' ? 'Pessoas' : 'Encomendas'}</Detail>
      <Detail label="Data pretendida"><time dateTime={item.requestedDate}>{civilDate(item.requestedDate)}</time></Detail>
      <Detail label="Origem">{endpoint(item.origin)}</Detail>
      <Detail label="Destino">{endpoint(item.destination)}</Detail>
    </>}
  </dl>
}

function RequestDetail({ item }: { item: FreightRequestDetail }) {
  const places = item.modality === 'PESSOA' ? { origin: 'Embarque', destination: 'Desembarque' }
    : { origin: 'Coleta', destination: 'Entrega' }
  return <>
    <Card className="space-y-3">
      <p className="font-semibold">{freightRequestStatusLabels[item.status]}.</p>
      <RequestFacts item={item} />
      <dl className="grid gap-3 sm:grid-cols-2">
        {item.clientName && <Detail label="Cliente">{item.clientName}</Detail>}
        <Detail label="Valor mínimo histórico">{currency(item.estimate.minimumFareCents)}</Detail>
        <Detail label="Valor por quilômetro histórico">{currency(item.estimate.ratePerKilometerCents)}</Detail>
      </dl>
      <p>Disponibilidade não verificada. Nenhum frete contratado. Nenhum recurso reservado ou designado.</p>
    </Card>
    <FreightNeedSummary heading="h2" need={item.need} meters={item.estimate.meters}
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

export default function FreightRequestsPage({ audience }: { audience: RequestAudience }) {
  const { solicitacaoId } = useParams()
  const { access, user } = useAuth()
  const active = access?.activeContext
  const activeKey = active && contextKey(active)
  const [, refresh] = useReducer((value: number) => value + 1, 0)
  const heading = useRef<HTMLHeadingElement>(null)
  const scopeKey = JSON.stringify([audience, solicitacaoId, activeKey, user?.id])
  const [uncertain, setUncertain] = useState<{ scope: string; operation: ResponseOperation }>()
  const pending = uncertain?.scope === scopeKey ? uncertain.operation : undefined
  const listPath = freightRequestRoutes[audience]
  const isClient = audience === 'client'
  const result = solicitacaoId === undefined
    ? isClient ? listClientFreightRequests() : listProviderFreightRequests(audience)
    : isClient ? readClientFreightRequest(solicitacaoId) : readProviderFreightRequest(audience, solicitacaoId)

  useEffect(() => {
    heading.current?.focus()
  }, [audience, solicitacaoId, result.kind, activeKey, user?.id])

  useEffect(() => {
    function storageChanged(event: StorageEvent) {
      if (event.storageArea === sessionStorage || event.key === null || requestQueryStorageKeys.has(event.key)) refresh()
    }
    function visible() {
      if (document.visibilityState === 'visible') refresh()
    }
    window.addEventListener('storage', storageChanged)
    window.addEventListener('focus', refresh)
    window.addEventListener('pageshow', refresh)
    document.addEventListener('visibilitychange', visible)
    // Repeat the initial read after subscribing to cover a publication during mounting.
    queueMicrotask(refresh)
    return () => {
      window.removeEventListener('storage', storageChanged)
      window.removeEventListener('focus', refresh)
      window.removeEventListener('pageshow', refresh)
      document.removeEventListener('visibilitychange', visible)
    }
  }, [])

  const title = solicitacaoId !== undefined ? 'Detalhe da solicitação' : isClient ? 'Minhas solicitações' : 'Solicitações recebidas'
  return <section className="mx-auto w-full max-w-5xl space-y-4 [overflow-wrap:anywhere]">
    <h1 ref={heading} tabIndex={-1} className="text-muv-h1 font-bold">{title}</h1>
    {solicitacaoId !== undefined && <Link className={linkStyle} to={listPath}>Voltar às solicitações</Link>}
    {result.kind !== 'ready' ? <Card className="space-y-3">
      <p role="status">{messages[result.kind]}</p>
      {(result.kind === 'inconsistent' || result.kind === 'unavailable' || result.kind === 'divergent') &&
        <Button onClick={refresh}>Tentar novamente</Button>}
    </Card> : <>
      {result.contextLabel && <p><strong>Contexto ativo:</strong> {result.contextLabel}</p>}
      {Array.isArray(result.data) ? result.data.length === 0 ? <Card className="space-y-3">
        <p role="status">{isClient ? 'Você ainda não enviou solicitações.' : 'Nenhuma solicitação recebida neste contexto.'}</p>
        {isClient && <Link className={linkStyle} to="/cliente/solicitar-frete">Iniciar nova necessidade</Link>}
      </Card> : <>
        <p role="status">{result.data.length} {result.data.length === 1 ? 'solicitação' : 'solicitações'}</p>
        <ul className="space-y-3">
          {result.data.map((item) => <li key={item.id}>
            <Card className="space-y-3">
              <h2 className="font-semibold">Solicitação {item.id}</h2>
              <p>{freightRequestStatusLabels[item.status]}.</p>
              <RequestFacts item={item} showNeed />
              <Link className={linkStyle} to={listPath + '/' + item.id} aria-label={`Ver solicitação ${item.id}`}>
                Ver solicitação
              </Link>
            </Card>
          </li>)}
        </ul>
      </> : <>
        <p role="status">Solicitação {result.data.id}</p>
        <RequestDetail item={result.data} />
        {audience !== 'client' && <FreightRequestResponseForm key={scopeKey}
          audience={audience} item={result.data} refresh={refresh} pending={pending}
          setPending={(operation) => setUncertain(operation ? { scope: scopeKey, operation } : undefined)} />}
      </>}
    </>}
  </section>
}
