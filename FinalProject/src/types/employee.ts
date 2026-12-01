export type EmployeeStatus = 'active' | 'inactive'

export interface Employee {
  id: number
  firstName: string
  lastName: string
  email: string
  phone: string
  department: string
  position: string
  salary: number
  status: EmployeeStatus
  joinDate: string
}

export type EmployeeInput = Omit<Employee, 'id'>