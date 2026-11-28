export const simulatedRoutes = {
  version: '2026-11-v1',
  points: [
    { id: 'fortaleza-a', label: 'Ponto fictício Fortaleza A', municipalityCode: '2304400' },
    { id: 'fortaleza-b', label: 'Ponto fictício Fortaleza B', municipalityCode: '2304400' },
    { id: 'fortaleza-c', label: 'Ponto fictício Fortaleza C', municipalityCode: '2304400' },
    { id: 'caucaia-a', label: 'Ponto fictício Caucaia A', municipalityCode: '2303709' },
    { id: 'natal-a', label: 'Ponto fictício Natal A', municipalityCode: '2408102' },
  ],
  routes: [
    { id: 'r-01', originId: 'fortaleza-a', destinationId: 'fortaleza-b', meters: 4200 },
    { id: 'r-02', originId: 'fortaleza-b', destinationId: 'fortaleza-a', meters: 5100 },
    { id: 'r-03', originId: 'fortaleza-a', destinationId: 'fortaleza-c', meters: 8750 },
    { id: 'r-04', originId: 'fortaleza-a', destinationId: 'caucaia-a', meters: 18750 },
    { id: 'r-05', originId: 'fortaleza-a', destinationId: 'natal-a', meters: 510000 },
  ],
}
