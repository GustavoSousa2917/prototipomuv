import { isCalendarDate, isCnhCurrent } from './driverProfessional'
import { isFreightModality } from './serviceRegion'
import type { ServiceRegion } from './serviceRegion'
import { evaluateReadiness, known, unavailable } from './providerReadiness'
import type { Fact, ReadinessFacts } from './providerReadiness'
import { providerKey } from './providerReference'
import { parsePositiveMeasure } from './vehicle'
import type { Vehicle } from './vehicle'

type CommonNeed = { originId: string; destinationId: string; date: string; time: string; notes: string }
export type FreightNeed = CommonNeed & (
  | { modality: 'PESSOA'; passengers: number; luggage: string }
  | { modality: 'ENCOMENDA'; description: string; packages: number; grams: number; liters: number; commonService: true;
      dimensions?: { item: string; length: number; width: number; height: number } }
)
export const initialNeedDraft = {
  modality: 'PESSOA', originId: '', destinationId: '', date: '', time: '', notes: '',
  passengers: '', luggage: '', description: '', packages: '', weight: '', volume: '', commonService: false,
  item: '', length: '', width: '', height: '',
}
export type NeedDraft = typeof initialNeedDraft
export type NeedErrors = Partial<Record<keyof NeedDraft, string>>

export function validateFreightNeed(draft: NeedDraft, today: Date) {
  const errors: NeedErrors = {}
  if (!draft.originId) errors.originId = 'Selecione um ponto de origem.'
  if (!draft.destinationId) errors.destinationId = 'Selecione um ponto de destino.'
  if (!Number.isFinite(today.getTime()) || !isCalendarDate(draft.date) || !isCnhCurrent(draft.date, today)) {
    errors.date = 'Informe uma data válida, igual ou posterior à data atual.'
  }
  if (draft.time && !/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(draft.time)) errors.time = 'Informe o horário no formato HH:mm.'
  if (!isFreightModality(draft.modality)) errors.modality = 'Selecione uma modalidade.'
  const common = { originId: draft.originId, destinationId: draft.destinationId, date: draft.date, time: draft.time, notes: draft.notes.trim() }
  if (common.notes.length > 500) errors.notes = 'Use até 500 caracteres.'
  let need: FreightNeed | undefined
  if (draft.modality === 'PESSOA') {
    const passengers = parsePositiveMeasure(draft.passengers, 0)
    const luggage = draft.luggage.trim()
    if (passengers === null) errors.passengers = 'Informe uma quantidade inteira positiva de passageiros.'
    if (luggage.length > 240) errors.luggage = 'Use até 240 caracteres.'
    if (passengers !== null) need = { ...common, modality: 'PESSOA', passengers, luggage }
  } else if (draft.modality === 'ENCOMENDA') {
    const description = draft.description.trim()
    const packages = parsePositiveMeasure(draft.packages, 0)
    const grams = parsePositiveMeasure(draft.weight, 3)
    const liters = parsePositiveMeasure(draft.volume, 3)
    if (!description || description.length > 500) errors.description = 'Informe uma descrição de até 500 caracteres.'
    if (packages === null) errors.packages = 'Informe uma quantidade inteira positiva de volumes.'
    if (grams === null) errors.weight = 'Informe um peso positivo em kg com até três casas decimais.'
    if (liters === null) errors.volume = 'Informe um volume positivo em m³ com até três casas decimais.'
    if (draft.commonService !== true) errors.commonService = 'Confirme que se trata de serviço comum.'
    const item = draft.item.trim()
    let dimensions: Extract<FreightNeed, { modality: 'ENCOMENDA' }>['dimensions']
    if (item || [draft.length, draft.width, draft.height].some((text) => text.trim())) {
      const length = parsePositiveMeasure(draft.length, 1)
      const width = parsePositiveMeasure(draft.width, 1)
      const height = parsePositiveMeasure(draft.height, 1)
      if (!item || item.length > 120) errors.item = 'Identifique o volume em até 120 caracteres.'
      if (length === null) errors.length = 'Informe uma medida positiva com até uma casa decimal.'
      if (width === null) errors.width = 'Informe uma medida positiva com até uma casa decimal.'
      if (height === null) errors.height = 'Informe uma medida positiva com até uma casa decimal.'
      if (length !== null && width !== null && height !== null) dimensions = { item, length, width, height }
    }
    if (packages !== null && grams !== null && liters !== null && draft.commonService === true) {
      need = { ...common, modality: 'ENCOMENDA', description, packages, grams, liters, commonService: true, dimensions }
    }
  }
  return need && !Object.keys(errors).length ? { kind: 'valid', need } as const : { kind: 'invalid', errors } as const
}

export function coversFreightEndpoints(covered: ReadonlySet<string>, origin: string, destination: string) {
  return covered.has(origin) && covered.has(destination)
}

export function fitsFreightNeed(need: FreightNeed, vehicle: Vehicle) {
  if (vehicle.status !== 'active' || !vehicle.modalities.includes(need.modality)) return false
  return need.modality === 'PESSOA'
    ? vehicle.passengers !== null && vehicle.passengers.count >= need.passengers
    : vehicle.cargo !== null && vehicle.cargo.grams >= need.grams && vehicle.cargo.liters >= need.liters
}

export function evaluateSpecificFreight(
  need: FreightNeed,
  endpoints: { originMunicipality: string; destinationMunicipality: string },
  facts: ReadinessFacts,
  regions: Fact<ServiceRegion[]>,
  vehicles: Fact<Vehicle[]>,
  date: Date,
  requireTariff = true,
) {
  let region = unavailable as Fact<boolean>
  if (regions.kind === 'known') {
    const key = providerKey(facts.provider)
    const covered = new Set(regions.value.filter((row) => row.modality === need.modality && providerKey(row.provider) === key)
      .map((row) => row.municipalityCode))
    if (!coversFreightEndpoints(covered, endpoints.originMunicipality, endpoints.destinationMunicipality)) return []
    region = known(true)
  }
  const effective = { ...facts, modalities: {
    ...facts.modalities, [need.modality]: { ...facts.modalities[need.modality], region },
  } }
  const assessment = evaluateReadiness(effective, date, vehicles, {
    modality: need.modality,
    requireTariff,
    vehicleFits: (vehicle) => fitsFreightNeed(need, vehicle),
    driverFits: (driver) => !driver.details || !isCalendarDate(driver.details.cnhExpiresAt) || driver.details.cnhExpiresAt >= need.date,
  }).modalities[0]
  return assessment.categories.map((category) => ({
    type: category.type,
    reasons: assessment.reasons, compatibilityReasons: category.compatibility.reasons,
    state: category.combinedMet ? 'satisfied' as const
      : category.state === 'conditionsPending' || category.state === 'notIntended' || category.compatibility.state === 'notMet'
        ? 'excluded' as const : 'inconclusive' as const,
  }))
}
