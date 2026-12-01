import type { Employee } from '../types/employee'

export type EmployeesStatus = 'loading' | 'success' | 'error'

export interface EmployeesState {
  employees: Employee[]
  status: EmployeesStatus
  error: string | null
}

export type EmployeesAction =
  | { type: 'FETCH_START' }
  | { type: 'FETCH_SUCCESS'; payload: Employee[] }
  | { type: 'FETCH_ERROR'; payload: string }
  | { type: 'ADD'; payload: Employee }
  | { type: 'UPDATE'; payload: Employee }
  | { type: 'DELETE'; payload: number }

export const initialEmployeesState: EmployeesState = {
  employees: [],
  status: 'loading',
  error: null,
}

export function employeesReducer(
  state: EmployeesState,
  action: EmployeesAction,
): EmployeesState {
  switch (action.type) {
    case 'FETCH_START':
      return { ...state, status: 'loading', error: null }
    case 'FETCH_SUCCESS':
      return { employees: action.payload, status: 'success', error: null }
    case 'FETCH_ERROR':
      return { ...state, status: 'error', error: action.payload }
    case 'ADD':
      return { ...state, employees: [...state.employees, action.payload] }
    case 'UPDATE':
      return {
        ...state,
        employees: state.employees.map((e) =>
          e.id === action.payload.id ? action.payload : e,
        ),
      }
    case 'DELETE':
      return {
        ...state,
        employees: state.employees.filter((e) => e.id !== action.payload),
      }
    default:
      return state
  }
}