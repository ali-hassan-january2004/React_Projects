import { useContext } from 'react'
import { EmployeesContext } from '../context/employees-context'

export function useEmployees() {
  const context = useContext(EmployeesContext)
  if (!context) {
    throw new Error('useEmployees must be used inside EmployeesProvider')
  }
  return context
}