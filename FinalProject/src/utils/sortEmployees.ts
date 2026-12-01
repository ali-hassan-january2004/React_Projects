import type { Employee } from '../types/employee'

export type SortKey = 'name' | 'department' | 'salary' | 'joinDate' | 'status'
export type SortDirection = 'asc' | 'desc'

export function sortEmployees(
  employees: Employee[],
  key: SortKey,
  direction: SortDirection,
): Employee[] {
  const factor = direction === 'asc' ? 1 : -1

  return [...employees].sort((a, b) => {
    switch (key) {
      case 'name':
        return (
          `${a.firstName} ${a.lastName}`.localeCompare(`${b.firstName} ${b.lastName}`) *
          factor
        )
      case 'department':
        return a.department.localeCompare(b.department) * factor
      case 'status':
        return a.status.localeCompare(b.status) * factor
      case 'salary':
        return (a.salary - b.salary) * factor
      case 'joinDate':
        return a.joinDate.localeCompare(b.joinDate) * factor
    }
  })
}