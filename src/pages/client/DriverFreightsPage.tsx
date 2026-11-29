import { CardRoute } from '../../components/common/CardContent'
import { Truck } from 'lucide-react'
import CardHeading from '../../components/common/CardHeading'
import { FreightStatusBadge } from '../../components/common/FreightStatusBadge'
import FreightExecutionPanel, { FreightExecutionSummary, FreightTimeline } from './FreightExecutionPanel'
import { useAuth } from '../../contexts/authContext'
import { contextKey } from '../../domain/accountAccess'
import { useEffect, useReducer, useRef, useState } from 'react'
import { Link, useParams } from 'react-router'
import Card from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import { driverFreightRoute } from '../../constants/environmentRoutes'
import { vehicleTypes } from '../../domain/vehicle'
import { queryDriverFreights } from '../../services/operationalFreightQueries'
import { Detail, FreightNeedSummary } from './FreightNeedSummary'
import { useFreightRefresh } from './useFreightRefresh'

const linkStyle = 'font-semibold text-primary underline underline-offset-2'
const point = (item: { label: string; municipality: string; uf: string }) => `${item.label} · ${item.municipality}/${item.uf}`

export default function DriverFreightsPage() {
  const { freteId } = useParams()
  const [, refresh] = useReducer((n: number) => n + 1, 0)
  const heading = useRef<HTMLHeadingElement>(null)
  const { user, access } = useAuth()
  const active = access?.activeContext
  const scope = JSON.stringify([user?.id, active && contextKey(active), freteId])
  const [closed, setClosed] = useState<string>()
  const result = queryDriverFreights(freteId)
  const detail = freteId && result.kind === 'ready' ? result.data[0] : undefined
  useFreightRefresh(refresh)
  useEffect(() => { heading.current?.focus() }, [freteId, result.kind])
  return <section className="mx-auto w-full max-w-5xl space-y-4 [overflow-wrap:anywhere]">
    <h1 ref={heading} tabIndex={-1} className="text-muv-h1 font-bold">{freteId ? 'Detalhe do frete designado' : 'Fretes designados'}</h1>
    {freteId && <Link className={linkStyle} to={driverFreightRoute}>Voltar aos fretes designados</Link>}
    {closed === scope ? null : result.kind !== 'ready' ? <Card className="space-y-3">
      <p role="status">{result.kind === 'unavailable' ? 'Uma fonte necessária está indisponível.'
        : result.kind === 'inconsistent' ? 'A coleção de fretes está inconsistente.' : 'Frete não encontrado neste vínculo.'}</p>
      <Button onClick={refresh}>Tentar novamente</Button>
    </Card> : !result.data.length ? <p role="status">Nenhum frete designado neste vínculo.</p>
      : result.data.map((item) => {
        const { vehicle, historicalVehicle } = item
        const endpoints = { origin: point(item.origin), destination: point(item.destination) }
        const labels = item.need.modality === 'PESSOA' ? ['Embarque', 'Desembarque'] : ['Coleta', 'Entrega']
        return <article key={item.id} className="space-y-3">
          <Card className="space-y-2">
            <CardHeading icon={Truck} title={item.need.modality === 'PESSOA' ? 'Frete de pessoas' : 'Frete de encomendas'}
              meta={vehicleTypes[item.category]} status={<FreightStatusBadge status={item.status} />} />
            <CardRoute origin={endpoints.origin} destination={endpoints.destination} />
            {freteId && <details className="text-muv-small text-muted">
              <summary>Identificador do frete</summary><p>{item.id}</p>
            </details>}
            <p>{vehicle ? 'Veículo atual: ' : 'Identificação histórica do veículo, dados atuais não confirmados: '}
              {[vehicle ?? historicalVehicle].map(({ vehicleName, color, plate }) => [vehicleName, color, plate].join(' · '))}</p>
            <p>Disponibilidade declarada pelo responsável em <time dateTime={item.availabilityAt}>{new Date(item.availabilityAt).toLocaleString('pt-BR')}</time>.</p>
            <p role="status">{item.assessment === 'eligible' ? 'Condições demonstrativas atuais atendidas.'
              : item.assessment === 'inconclusive' ? 'Avaliação atual inconclusiva. Consulte o responsável.'
                : 'Designação exige revisão operacional. Consulte o responsável.'}</p>
            <FreightExecutionSummary execution={item.execution} />
            {!freteId && <Link className={linkStyle} to={driverFreightRoute + '/' + item.id}>Ver detalhe do frete</Link>}
          </Card>
          {item.timeline && <FreightTimeline events={item.timeline} />}
          <FreightNeedSummary need={item.need} meters={item.meters} endpoints={endpoints} showRoute={false} />
          <p>A acomodação física depende de confirmação.</p>
          {freteId && (['origin', 'destination'] as const).map((key, index) => {
            const { reference, instructions } = item.operational[key]
            return (reference || instructions) && <Card key={key}>
              <h3 className="font-semibold">{labels[index]}</h3>
              <dl>{reference && <Detail label="Referência do local">{reference}</Detail>}
                {instructions && <Detail label="Instruções de acesso">{instructions}</Detail>}</dl>
            </Card>
          })}
        </article>
      })}
    {freteId && <FreightExecutionPanel key={scope} audience="linkedDriver" id={freteId}
      modality={detail?.need.modality} date={detail?.need.date} refresh={refresh} onTerminal={() => setClosed(scope)} />}
  </section>
}
