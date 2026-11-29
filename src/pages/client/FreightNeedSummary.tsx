import { CardFact as Detail, CardRoute } from '../../components/common/CardContent'
export { CardFact as Detail } from '../../components/common/CardContent'
import Card from '../../components/ui/Card'
import type { FreightNeed } from '../../domain/freightNeed'
import { formatMeasure } from '../../domain/vehicle'

type NeedContent<T> = T extends FreightNeed ? Omit<T, 'originId' | 'destinationId'> : never

export function FreightNeedSummary({ need, meters, endpoints, heading: Heading = 'h3', showRoute = true }: {
  need: NeedContent<FreightNeed>; meters: number
  endpoints: { origin: string; destination: string }; heading?: 'h2' | 'h3'; showRoute?: boolean
}) {
  const distanceKm = (meters: number) => formatMeasure(meters, 3) + ' km'
  return <Card className="space-y-3">
    <Heading className="font-semibold">Resumo da necessidade</Heading>
    {showRoute && <CardRoute origin={endpoints.origin} destination={endpoints.destination} />}
    <dl className="grid gap-x-3 gap-y-2 [grid-template-columns:repeat(auto-fit,minmax(min(100%,max(9rem,calc((100%_-_1.5rem)/3))),1fr))]">
      <Detail label="Modalidade">{need.modality === 'PESSOA' ? 'Pessoas' : 'Encomendas'}</Detail>
      <Detail label="Distância simulada">{distanceKm(meters)}</Detail>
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
