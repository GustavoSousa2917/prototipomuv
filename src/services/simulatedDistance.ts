import { findMunicipality } from '../data/municipalities'
import { simulatedRoutes } from '../data/simulatedRoutes'

type Point = { id: string; label: string; municipalityCode: string }
type Route = { id: string; originId: string; destinationId: string; meters: number }
type Catalog = { version: string; points: readonly Point[]; routes: readonly Route[] }

const identifier = (value: unknown) => typeof value === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value)
const pairKey = (originId: string, destinationId: string) => JSON.stringify([originId, destinationId])

export function createDistanceSource(catalog: Catalog) {
  const points = catalog.points.map((point) => ({ ...point, municipality: findMunicipality(point.municipalityCode) }))
  const byId = new Map(points.map((point) => [point.id, point]))
  const routes = new Map(catalog.routes.map((route) => [pairKey(route.originId, route.destinationId), { ...route }]))
  const version = catalog.version
  const valid = identifier(version) && points.length > 0 && byId.size === points.length
    && points.every((point) => identifier(point.id) && typeof point.label === 'string' && point.label.trim() && point.municipality)
    && routes.size === catalog.routes.length && new Set(catalog.routes.map(({ id }) => id)).size === routes.size
    && [...routes.values()].every((route) => identifier(route.id) && route.originId !== route.destinationId
      && byId.has(route.originId) && byId.has(route.destinationId) && Number.isSafeInteger(route.meters) && route.meters > 0)

  return {
    points: valid ? points.flatMap(({ municipality, ...point }) =>
      municipality ? [{ ...point, municipality: municipality.name, uf: municipality.uf }] : []) : [],
    resolve(originId: string, destinationId: string) {
      if (!valid) return { kind: 'unavailable' } as const
      const origin = byId.get(originId), destination = byId.get(destinationId)
      if (!origin || !destination) return { kind: 'invalidPoints' } as const
      if (originId === destinationId) return { kind: 'samePoint' } as const
      const route = routes.get(pairKey(originId, destinationId))
      if (!route) return { kind: 'unsupported' } as const
      return {
        kind: 'resolved', routeId: route.id, originId, destinationId, meters: route.meters,
        originMunicipality: origin.municipalityCode, destinationMunicipality: destination.municipalityCode,
        version, source: 'simulated',
      } as const
    },
  }
}

const source = createDistanceSource(simulatedRoutes)
export const simulatedPoints = source.points
export const resolveSimulatedDistance = source.resolve
export const distanceMessages = {
  invalidPoints: 'Selecione os pontos fictícios de origem e destino.',
  samePoint: 'Escolha pontos diferentes para origem e destino.',
  unsupported: 'Percurso sem distância simulada neste protótipo.',
  unavailable: 'Fonte de distância simulada indisponível.',
}
