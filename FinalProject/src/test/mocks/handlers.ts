import { http, HttpResponse } from 'msw'
import type { Employee, EmployeeInput } from '../../types/employee'

const API = 'http://localhost:3001'

export const mockEmployees: Employee[] = [
  {
    id: 1,
    firstName: 'Sara',
    lastName: 'Khan',
    email: 'sara.khan@company.com',
    phone: '03001234567',
    department: 'Engineering',
    position: 'Frontend Developer',
    salary: 120000,
    status: 'active',
    joinDate: '2024-03-15',
  },
  {
    id: 2,
    firstName: 'Bilal',
    lastName: 'Hussain',
    email: 'bilal.hussain@company.com',
    phone: '03331234567',
    department: 'Sales',
    position: 'Sales Executive',
    salary: 90000,
    status: 'inactive',
    joinDate: '2023-05-20',
  },
]

export const handlers = [
  http.get(`${API}/employees`, () => HttpResponse.json(mockEmployees)),

  http.post(`${API}/employees`, async ({ request }) => {
    const body = (await request.json()) as EmployeeInput
    return HttpResponse.json({ id: 99, ...body }, { status: 201 })
  }),

  http.put(`${API}/employees/:id`, async ({ request, params }) => {
    const body = (await request.json()) as EmployeeInput
    return HttpResponse.json({ id: Number(params.id), ...body })
  }),

  http.delete(`${API}/employees/:id`, () => HttpResponse.json({})),
]