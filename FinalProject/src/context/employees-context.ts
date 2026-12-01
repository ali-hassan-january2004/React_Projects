import { createContext } from 'react'
import type { Employee, EmployeeInput } from '../types/employee'
import type { EmployeesStatus } from '../reducers/employeesReducer'

export interface EmployeesContextValue {
  employees: Employee[]
  status: EmployeesStatus
  error: string | null
  reload: () => void
  addEmployee: (input: EmployeeInput) => Promise<void>
  updateEmployee: (id: number, input: EmployeeInput) => Promise<void>
  deleteEmployee: (id: number) => Promise<void>
}

export const EmployeesContext = createContext<EmployeesContextValue | null>(null)