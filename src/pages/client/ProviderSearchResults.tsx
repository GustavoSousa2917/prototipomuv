import { Building2, Car } from 'lucide-react'
import CardHeading from '../../components/common/CardHeading'
import Badge from '../../components/ui/Badge'
import { useEffect, useRef } from 'react'
import { Detail, FreightNeedSummary } from './FreightNeedSummary'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import { formatTariffAmount } from '../../domain/tariff'
import { formatMeasure, vehicleTypes } from '../../domain/vehicle'
import type { VehicleType } from '../../domain/vehicle'
import { selectionKey } from '../../services/providerSearch'
import type { SearchCandidate, SearchResult } from '../../services/providerSearch'
import { simulatedPoints } from '../../services/simulatedDistance'

const money = (cents: number) => 'R$ ' + formatTariffAmount(cents)
const distanceKm = (meters: number) => formatMeasure(meters, 3) + ' km'

function endpointLabel(id: string) {
  const point = simulatedPoints.find((option) => option.id === id)
  return point ? `${point.label} · ${point.municipality}/${point.uf}` : id
}

export function NeedSummary({ result, endpoints, heading: Heading = 'h3' }: {
  result: { need: SearchResult['need']; route: Pick<SearchResult['route'], 'meters'> }
  endpoints?: { origin: string; destination: string }; heading?: 'h2' | 'h3'
}) {
  const { need, route } = result
  return <FreightNeedSummary need={need} meters={route.meters} heading={Heading} endpoints={{
    origin: endpoints?.origin ?? endpointLabel(need.originId),
    destination: endpoints?.destination ?? endpointLabel(need.destinationId),
  }} />
}

export function SearchCategories({ result, disabled, choose }: {
  result: SearchResult; disabled: boolean; choose: (category: VehicleType) => void
}) {
  return <ul className="grid gap-3 sm:grid-cols-2">
    {(Object.entries(vehicleTypes) as [VehicleType, string][]).map(([category, name]) => {
      const count = result.candidates.filter((candidate) => candidate.category === category).length
      const uncertain = result.unknownRegistration || result.uncertainCategories.has(category)
      const priceUnavailable = result.unavailableCategories.has(category)
      return <li key={category}><Card className="h-full space-y-2">
        <CardHeading title={name} icon={Car} level={3} />
        <p>{count ? `${count} ${count === 1 ? 'candidato confirmado' : 'candidatos confirmados'}`
          : uncertain || priceUnavailable ? 'Sem candidatos comparáveis confirmados nesta avaliação.'
            : 'Nenhum candidato atende aos critérios demonstrativos.'}</p>
        {uncertain && <p>Parte da avaliação desta categoria está inconclusiva.</p>}
        {priceUnavailable && <p>Estimativa indisponível para uma ou mais opções.</p>}
        {count > 0 && <Button disabled={disabled} onClick={() => choose(category)}>Escolher {name}</Button>}
      </Card></li>
    })}
  </ul>
}

const providerNames = { autonomous: 'Prestador autônomo', company: 'Empresa', cooperative: 'Cooperativa' }

export function ProviderCard({ candidate, selected, stale, disabled, select }: {
  candidate: SearchCandidate; selected?: boolean; stale?: boolean; disabled?: boolean; select?: () => void
}) {
  return <Card className={`space-y-3 ${selected ? 'border-primary bg-primary-light' : ''}`}>
    <CardHeading title={candidate.name} icon={Building2} level={3}
      meta={providerNames[candidate.type] + ' · ' + vehicleTypes[candidate.category]}
      status={selected && <Badge variant="success">Selecionado</Badge>} />
    {candidate.rating && <p>{candidate.rating.average.toLocaleString('pt-BR', { maximumFractionDigits: 2 })} de 5 · {candidate.rating.count} avaliação(ões)</p>}
    <dl className="grid gap-3 sm:grid-cols-3">
      <Detail label="Estimativa"><strong className="text-muv-h3 text-primary">{money(candidate.estimate.cents)}</strong></Detail>
      <Detail label="Valor mínimo">{money(candidate.estimate.minimumFareCents)}</Detail>
      <Detail label="Valor por km">{money(candidate.estimate.ratePerKilometerCents)}</Detail>
    </dl>
    <p>{stale ? 'Critérios demonstrativos aguardam atualização.' : 'Critérios demonstrativos atendidos.'} Disponibilidade não verificada.</p>
    {select && <Button variant={selected ? 'secondary' : 'outline'} aria-pressed={selected ?? false}
      disabled={disabled} onClick={select} aria-label={`${selected ? 'Selecionado' : 'Selecionar'}: ${candidate.name}`}>
      {selected ? 'Selecionado' : 'Selecionar prestador'}
    </Button>}
  </Card>
}

export function ProviderComparison({ result, category, selected, stale, disabled, select }: {
  result: SearchResult; category: VehicleType; selected?: SearchCandidate
  stale: boolean; disabled: boolean; select: (candidate: SearchCandidate) => void
}) {
  return <ul className="space-y-3">
    {result.candidates.filter((candidate) => candidate.category === category).map((candidate) => {
      const key = selectionKey(candidate)
      const isSelected = !!selected && selectionKey(selected) === key
      return <li key={key}><ProviderCard candidate={candidate}
        selected={isSelected} stale={stale} disabled={disabled} select={() => select(candidate)} /></li>
    })}
  </ul>
}

export function QuoteConfirmation({ previous, current, confirm, cancel, cancelLabel = 'Desistir da alteração' }: {
  previous: SearchCandidate; current: SearchCandidate; confirm: () => void; cancel: () => void; cancelLabel?: string
}) {
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    heading.current?.focus()
  }, [current])
  const distanceChanged = previous.estimate.meters !== current.estimate.meters
  return <Card className="space-y-3">
    <h3 ref={heading} tabIndex={-1} className="font-semibold">Confirmar alteração</h3>
    {distanceChanged &&
      <p>Distância simulada alterada de {distanceKm(previous.estimate.meters)} para {distanceKm(current.estimate.meters)}.</p>}
    {current.estimate.cents !== previous.estimate.cents &&
      <p>{distanceChanged ? 'Estimativa alterada.' : 'Tarifa alterada.'}
        {' '}Estimativa anterior {money(previous.estimate.cents)}. Nova estimativa {money(current.estimate.cents)}.</p>}
    <p>Valor a confirmar {money(current.estimate.cents)} · {distanceKm(current.estimate.meters)}.</p>
    <div className="flex flex-wrap gap-2">
      <Button onClick={confirm}>Confirmar alteração</Button>
      <Button variant="outline" onClick={cancel}>{cancelLabel}</Button>
    </div>
  </Card>
}
