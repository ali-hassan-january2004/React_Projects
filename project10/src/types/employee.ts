export type Department = 'Engineering' | 'HR' | 'Sales' | 'Finance';

export interface EmergencyContact {
  name: string;
  phone: string;
  relationship: string;
}

export interface Employee {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  department: Department;
  role: string;
  salary: number;
  startDate: string; // YYYY-MM-DD
  contacts: EmergencyContact[];
}

// Utility types
export type NewEmployee = Omit<Employee, 'id'>; // form values (no id yet)
export type EmployeeUpdate = Partial<NewEmployee>; // edit: any subset of fields
export type EmployeeSummary = Pick<Employee, 'id' | 'firstName' | 'lastName' | 'email'>;