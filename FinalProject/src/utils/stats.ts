import type { Employee } from '../types/employee'

const DAY_MS = 24 * 60 * 60 * 1000

export function countNewJoiners(
  employees: Employee[],
  days = 30,
  now = Date.now(),
): number {
  const cutoff = now - days * DAY_MS
  return employees.filter((e) => new Date(e.joinDate).getTime() >= cutoff).length
}