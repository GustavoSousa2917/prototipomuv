import { retiredKind, storedField } from './retiredRecords'
import { contextKey, isAccessAssignment } from '../domain/accountAccess'
import type { AssignedContext } from '../domain/accountAccess'

export const accessAssignmentStorageKey = 'muv.accessAssignments.v1'

function isRetiredAssignment(row: unknown) {
  return retiredKind(storedField(row, 'context'))
}

export function readAccessAssignments(): unknown {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(accessAssignmentStorageKey) ?? '[]')
    return Array.isArray(stored) ? stored.filter((row) => !isRetiredAssignment(row)) : stored
  } catch {
    return null
  }
}

export function ensureAccessAssignments(userId: string, contexts: readonly AssignedContext[], persist = true) {
  const stored: unknown = JSON.parse(localStorage.getItem(accessAssignmentStorageKey) ?? '[]')
  if (!Array.isArray(stored) || !stored.filter((row) => !isRetiredAssignment(row)).every(isAccessAssignment)) return false

  const existing = stored.filter(isAccessAssignment).filter((assignment) => assignment.userId === userId)
  if (existing.length) {
    const keys = new Set(existing.map(({ context }) => contextKey(context)))
    return keys.size === existing.length && keys.size === contexts.length
      && contexts.every((context) => keys.has(contextKey(context)))
  }

  if (persist && contexts.length) {
    localStorage.setItem(accessAssignmentStorageKey, JSON.stringify([
      ...stored,
      ...contexts.map((context) => ({ userId, context })),
    ]))
  }
  return true
}
