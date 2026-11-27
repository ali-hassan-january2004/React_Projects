import type { Employee, EmployeeUpdate, NewEmployee } from '@/types/employee';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export class ApiError extends Error {
  fieldErrors: Partial<Record<keyof NewEmployee, string>>;

  constructor(message: string, fieldErrors: Partial<Record<keyof NewEmployee, string>> = {}) {
    super(message);
    this.name = 'ApiError';
    this.fieldErrors = fieldErrors;
  }
}

// Fake database
const employees: Employee[] = [
  {
    id: 1,
    firstName: 'Ali',
    lastName: 'Hassan',
    email: 'ali@company.com',
    phone: '+92 300 1234567',
    department: 'Engineering',
    role: 'AI Intern',
    salary: 50000,
    startDate: '2026-01-15',
    contacts: [{ name: 'Sara Hassan', phone: '+92 301 7654321', relationship: 'Sister' }],
  },
];
let nextId = 2;

const emailTaken = (email: string, excludeId?: number) =>
  employees.some((e) => e.email.toLowerCase() === email.toLowerCase() && e.id !== excludeId);

// Used for async validation
export async function isEmailTaken(email: string, excludeId?: number): Promise<boolean> {
  await delay(600);
  return emailTaken(email, excludeId);
}

export async function getEmployee(id: number): Promise<Employee> {
  await delay(400);
  const found = employees.find((e) => e.id === id);
  if (!found) throw new ApiError('Employee not found');
  return found;
}

export async function createEmployee(data: NewEmployee): Promise<Employee> {
  await delay(800);
  if (emailTaken(data.email)) {
    throw new ApiError('Could not create employee', { email: 'This email is already registered' });
  }
  const created: Employee = { id: nextId++, ...data };
  employees.push(created);
  return created;
}

export async function updateEmployee(id: number, data: EmployeeUpdate): Promise<Employee> {
  await delay(800);
  // Test trick: type "fail" as last name to simulate a general server error
  if (data.lastName?.toLowerCase() === 'fail') {
    throw new ApiError('Server error: could not save changes. Please try again.');
  }
  if (data.email && emailTaken(data.email, id)) {
    throw new ApiError('Could not save', { email: 'This email is already registered' });
  }
  const index = employees.findIndex((e) => e.id === id);
  if (index === -1) throw new ApiError('Employee not found');
  employees[index] = { ...employees[index], ...data };
  return employees[index];
}