import { ClipboardList, Gauge, Plus, ShieldCheck, Truck } from 'lucide-react'
import { IndicatorCard } from '../../components/common/CardContent'
import PageHeader from '../../components/common/PageHeader'
import { useReducer } from 'react'
import { Link } from 'react-router'
import { contractedFreightRoutes, driverFreightRoute, freightRequestRoutes } from '../../constants/environmentRoutes'
import { isTerminalFreight } from '../../domain/freightRequest'
import { listAuthorizationAttempts } from '../../services/authorizationAdministration'
import { queryAftercare } from '../../services/freightAftercare'
import { listClientFreightRequests, listProviderFreightRequests } from '../../services/freightRequestQueries'
import type { RequestAudience } from '../../services/freightRequestQueries'
import { queryDriverFreights } from '../../services/operationalFreightQueries'
import { useFreightRefresh } from '../client/useFreightRefresh'

type Metric = { label: string; count: number | null; to: string; link: string }
type Audience = RequestAudience | 'linkedDriver' | 'admin'

function metrics(audience: Audience): Metric[] {
  if (audience === 'admin') {
    const authorizations = listAuthorizationAttempts()
    const cases = queryAftercare('admin')
    return [
      { label: 'Autorizações pendentes', count: authorizations.kind === 'ready'
        ? authorizations.attempts.filter(({ status }) => status === 'PENDING').length : null,
      to: '/admin/autorizacoes', link: 'Ver autorizações' },
      { label: 'Contestações pendentes', count: cases.kind === 'ready'
        ? cases.data.filter(({ dispute }) => dispute && dispute.status !== 'Encerrada').length : null,
      to: '/admin/contestacoes', link: 'Ver contestações' },
    ]
  }
  if (audience === 'linkedDriver') {
    const result = queryDriverFreights()
    const rows = result.kind === 'ready' ? result.data : null
    return [
      { label: 'Fretes designados', count: rows?.length ?? null, to: driverFreightRoute, link: 'Ver fretes designados' },
      { label: 'Fretes em execução', count: rows?.filter(({ status }) => status === 'EM_EXECUCAO').length ?? null,
        to: driverFreightRoute, link: 'Ver fretes' },
      { label: 'Fretes interrompidos', count: rows?.filter(({ status }) => status === 'INTERROMPIDO').length ?? null,
        to: driverFreightRoute, link: 'Ver fretes' },
    ]
  }
  const client = audience === 'client'
  const requests = client ? listClientFreightRequests() : listProviderFreightRequests(audience)
  const statuses = requests.kind === 'ready' ? requests.data.flatMap(({ freight }) => freight ? [freight.status] : []) : null
  const requestCount = requests.kind !== 'ready' ? null : client ? requests.data.length
    : requests.data.filter(({ status }) => status === 'awaitingProviderResponse').length
  const to = contractedFreightRoutes[audience]
  return [
    { label: client ? 'Solicitações' : 'Solicitações aguardando resposta', count: requestCount,
      to: freightRequestRoutes[audience], link: 'Ver solicitações' },
    { label: 'Fretes ativos', count: statuses?.filter((state) => !isTerminalFreight(state)).length ?? null, to, link: 'Ver fretes' },
    { label: client ? 'Fretes concluídos' : 'Designações pendentes',
      count: statuses?.filter((state) => state === (client ? 'CONCLUIDO' : 'AGUARDANDO_DESIGNACAO')).length ?? null,
      to, link: 'Ver fretes' },
  ]
}

export default function ActivityDashboard({ audience }: { audience: Audience }) {
  const [, refresh] = useReducer((count: number) => count + 1, 0)
  useFreightRefresh(refresh)
  return <section className="space-y-4 [overflow-wrap:anywhere]">
    <PageHeader title="Visão geral" description="Acompanhe os registros do seu contexto e acesse as ações disponíveis."
      actions={audience === 'client' && <Link
        className="inline-flex min-h-[var(--muv-button-height)] items-center gap-2 rounded-muv-button bg-primary px-4 py-2 font-semibold text-white hover:bg-primary-dark"
        to="/cliente/solicitar-frete">
        <Plus size={18} aria-hidden="true" />Solicitar frete
      </Link>} />
    <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
      {metrics(audience).map(({ label, count, to, link }, index) => <li key={label}>
        <IndicatorCard title={label} icon={audience === 'admin' ? ShieldCheck : [ClipboardList, Truck, Gauge][index]} value={count ?? 'Indisponível'}>
          <Link className="text-primary underline" to={to}>{link}</Link>
        </IndicatorCard>
      </li>)}
    </ul>
  </section>
}
