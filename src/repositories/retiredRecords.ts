// Compatibilidade de leitura para o formato v1/v2 anterior à DEC-061.
// Os registros retirados ficam na chave original e são preservados nas gravações.
export function storedField(value: unknown, key: string): unknown {
  return value && typeof value === 'object' && Object.hasOwn(value, key)
    ? (value as Record<string, unknown>)[key]
    : undefined
}

export function retiredKind(value: unknown) {
  return storedField(value, 'kind') === 'cooperative'
}

export function splitRetired(value: unknown, isRetired: (row: unknown) => boolean) {
  if (!Array.isArray(value)) throw new Error('Coleção local inválida.')
  const active: unknown[] = []
  const retired: unknown[] = []
  for (const row of value) (isRetired(row) ? retired : active).push(row)
  return { active, retired }
}

export function splitRetiredStore(key: string, field: string) {
  const stored: unknown = JSON.parse(localStorage.getItem(key) ?? '[]')
  return splitRetired(stored, (row) => retiredKind(storedField(row, field)))
}

export function writeWithRetired(key: string, field: string, active: readonly unknown[]) {
  const { retired } = splitRetiredStore(key, field)
  localStorage.setItem(key, JSON.stringify([...active, ...retired]))
}
