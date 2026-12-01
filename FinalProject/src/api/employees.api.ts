import { request } from './client'
import type { Employee, EmployeeInput } from '../types/employee'

export function getEmployees() {
  return request<Employee[]>('/employees')
}

export function createEmployee(input: EmployeeInput) {
  return request<Employee>('/employees', {
    method: 'POST',
    body: JSON.stringify(input),
  })
}

export function updateEmployee(id: number, input: EmployeeInput) {
  return request<Employee>(`/employees/${id}`, {
    method: 'PUT',
    body: JSON.stringify(input),
  })
}

export function deleteEmployee(id: number) {
  return request<void>(`/employees/${id}`, { method: 'DELETE' })
}