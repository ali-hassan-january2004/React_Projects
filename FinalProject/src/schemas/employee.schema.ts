import { z } from 'zod'

export const employeeSchema = z.object({
  firstName: z.string().trim().min(2, 'First name must be at least 2 characters'),
  lastName: z.string().trim().min(2, 'Last name must be at least 2 characters'),
  email: z.string().trim().min(1, 'Email is required').email('Enter a valid email'),
  phone: z
    .string()
    .trim()
    .regex(/^03\d{9}$/, 'Phone must look like 03001234567'),
  department: z.string().min(1, 'Select a department'),
  position: z.string().trim().min(2, 'Position is required'),
  salary: z
    .number({ message: 'Salary is required' })
    .positive('Salary must be greater than 0'),
  status: z.enum(['active', 'inactive']),
  joinDate: z.string().min(1, 'Join date is required'),
})

export type EmployeeFormValues = z.infer<typeof employeeSchema>