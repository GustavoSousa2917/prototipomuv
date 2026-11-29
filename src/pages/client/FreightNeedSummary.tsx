import type { ReactNode } from 'react'
import Card from '../../components/ui/Card'
import type { FreightNeed } from '../../domain/freightNeed'
import { formatMeasure } from '../../domain/vehicle'

type NeedContent<T> = T extends FreightNeed ? Omit<T, 'originId' | 'destinationId'> : never

export function Detail({ label, children }: { label: string; children: ReactNode }) {
  return <div className="min-w-0">
    <dt className="font-semibold">{label}</dt>
    <dd className="whitespace-pre-wrap">{children}</dd>
  </div>
}

export function FreightNeedSummary({ need, meters, endpoints, heading: Heading = 'h3' }: {
  need: NeedContent<FreightNeed>; meters: number
  endpoints: { origin: string; destination: string }; heading?: 'h2' | 'h3'
}) {
  const distanceKm = (meters: number) => formatMeasure(meters, 3) + ' km'
  return <Card className="space-y-3">
    <Heading className="font-semibold">Resumo da necessidade</Heading>
    <dl className="grid gap-3 sm:grid-cols-2">
      <Detail label="Modalidade">{need.modality === 'PESSOA' ? 'Pessoas' : 'Encomendas'}</Detail>
      <Detail label="Distância simulada">{distanceKm(meters)}</Detail>
      <Detail label="Origem">{endpoints.origin}</Detail>
      <Detail label="Destino">{endpoints.destination}</Detail>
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
