import { request } from './client'
import type { Department } from '../types/department'

export function getDepartments() {
  return request<Department[]>('/departments')
}