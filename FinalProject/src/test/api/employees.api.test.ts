import { http, HttpResponse } from 'msw'
import {
  createEmployee,
  deleteEmployee,
  getEmployees,
  updateEmployee,
} from '../../api/employees.api'
import { mockEmployees } from '../mocks/handlers'
import { server } from '../mocks/server'

const input = {
  firstName: mockEmployees[0].firstName,
  lastName: mockEmployees[0].lastName,
  email: mockEmployees[0].email,
  phone: mockEmployees[0].phone,
  department: mockEmployees[0].department,
  position: mockEmployees[0].position,
  salary: mockEmployees[0].salary,
  status: mockEmployees[0].status,
  joinDate: mockEmployees[0].joinDate,
}

describe('employees API', () => {
  it('fetches employees', async () => {
    const employees = await getEmployees()
    expect(employees).toEqual(mockEmployees)
  })

  it('creates an employee', async () => {
    const created = await createEmployee(input)
    expect(created).toMatchObject({ id: 99, firstName: 'Sara' })
  })

  it('updates an employee', async () => {
    const updated = await updateEmployee(1, { ...input, position: 'Senior Developer' })
    expect(updated).toMatchObject({ id: 1, position: 'Senior Developer' })
  })

  it('deletes an employee without throwing', async () => {
    await expect(deleteEmployee(1)).resolves.not.toThrow()
  })

  it('throws when the server responds with an error', async () => {
    server.use(
      http.get('http://localhost:3001/employees', () =>
        HttpResponse.json({}, { status: 500 }),
      ),
    )

    await expect(getEmployees()).rejects.toThrow('Request failed with status 500')
  })
})