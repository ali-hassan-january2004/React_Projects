import { useCallback, useEffect, useMemo, useReducer, type ReactNode } from 'react'
import * as api from '../api/employees.api'
import {
  employeesReducer,
  initialEmployeesState,
} from '../reducers/employeesReducer'
import type { EmployeeInput } from '../types/employee'
import { EmployeesContext } from './employees-context'

export function EmployeesProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(employeesReducer, initialEmployeesState)

  const load = useCallback(async () => {
    try {
      const employees = await api.getEmployees()
      dispatch({ type: 'FETCH_SUCCESS', payload: employees })
    } catch (error) {
      dispatch({
        type: 'FETCH_ERROR',
        payload: error instanceof Error ? error.message : 'Failed to load employees',
      })
    }
  }, [])

  useEffect(() => {
    void load()
  }, [load])

  const reload = useCallback(() => {
    dispatch({ type: 'FETCH_START' })
    void load()
  }, [load])

  const addEmployee = useCallback(async (input: EmployeeInput) => {
    const created = await api.createEmployee(input)
    dispatch({ type: 'ADD', payload: created })
  }, [])

  const updateEmployee = useCallback(async (id: number, input: EmployeeInput) => {
    const updated = await api.updateEmployee(id, input)
    dispatch({ type: 'UPDATE', payload: updated })
  }, [])

  const deleteEmployee = useCallback(async (id: number) => {
    await api.deleteEmployee(id)
    dispatch({ type: 'DELETE', payload: id })
  }, [])

  const value = useMemo(
    () => ({
      employees: state.employees,
      status: state.status,
      error: state.error,
      reload,
      addEmployee,
      updateEmployee,
      deleteEmployee,
    }),
    [state, reload, addEmployee, updateEmployee, deleteEmployee],
  )

  return <EmployeesContext.Provider value={value}>{children}</EmployeesContext.Provider>
}