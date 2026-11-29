import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import { formatTariffAmount } from '../../domain/tariff'
import { formatMeasure, vehicleTypes } from '../../domain/vehicle'
import type { VehicleType } from '../../domain/vehicle'
import { selectionKey } from '../../services/providerSearch'
import type { SearchCandidate, SearchResult } from '../../services/providerSearch'
import { simulatedPoints } from '../../services/simulatedDistance'

function Detail({ label, children }: { label: string; children: ReactNode }) {
  return <div className="min-w-0">
    <dt className="font-semibold">{label}</dt>
    <dd className="whitespace-pre-wrap">{children}</dd>
  </div>
}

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
  return <Card className="space-y-3">
    <Heading className="font-semibold">Resumo da necessidade</Heading>
    <dl className="grid gap-3 sm:grid-cols-2">
      <Detail label="Modalidade">{need.modality === 'PESSOA' ? 'Pessoas' : 'Encomendas'}</Detail>
      <Detail label="Distância simulada">{distanceKm(route.meters)}</Detail>
      <Detail label="Origem">{endpoints?.origin ?? endpointLabel(need.originId)}</Detail>
      <Detail label="Destino">{endpoints?.destination ?? endpointLabel(need.destinationId)}</Detail>
      <Detail label="Data pretendida">{need.date.split('-').reverse().join('/')}</Detail>
      {need.time && <Detail label="Horário na origem">{need.time}</Detail>}
      {need.modality === 'PESSOA' ? <>
        <Detail label="Passageiros">{need.passengers}</Detail>
        {need.luggage && <Detail label="Bagagem">{need.luggage}</Detail>}
      </> : <>
        <Detail label="Descrição">{need.description}</Detail>
        <Detail label="Quantidade de volumes">{need.packages}</Detail>
        <Detail label="Peso total">{formatMeasure(need.grams, 3)} kg</Detail>
        <Detail label="Volume total">{formatMeasure(need.liters, 3)} m³</Detail>
        {need.dimensions && <Detail label="Dimensões informativas">
          {need.dimensions.item} · {[need.dimensions.length, need.dimensions.width, need.dimensions.height]
            .map((value) => formatMeasure(value, 1)).join(' × ')} cm (comprimento × largura × altura)
        </Detail>}
      </>}
      {need.notes && <Detail label="Observações">{need.notes}</Detail>}
    </dl>
  </Card>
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
        <h3 className="font-semibold">{name}</h3>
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
  return <Card className="space-y-3">
    <h3 className="font-semibold">{candidate.name}</h3>
    <p>{providerNames[candidate.type]} · {vehicleTypes[candidate.category]}</p>
    <dl className="grid gap-3 sm:grid-cols-3">
      <Detail label="Estimativa">{money(candidate.estimate.cents)}</Detail>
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
