import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import Button from '../ui/Button'
import Input from '../ui/Input'
import Select from '../ui/Select'
import {
  employeeSchema,
  type EmployeeFormValues,
} from '../../schemas/employee.schema'
import type { Department } from '../../types/department'

interface EmployeeFormProps {
  departments: Department[]
  submitLabel: string
  defaultValues?: Partial<EmployeeFormValues>
  onSubmit: (values: EmployeeFormValues) => Promise<void> | void
  onCancel?: () => void
}

export default function EmployeeForm({
  departments,
  submitLabel,
  defaultValues,
  onSubmit,
  onCancel,
}: EmployeeFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<EmployeeFormValues>({
    resolver: zodResolver(employeeSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      department: '',
      position: '',
      status: 'active',
      joinDate: '',
      ...defaultValues,
    },
  })

  return (
    <form
      onSubmit={handleSubmit(async (values) => {
        await onSubmit(values)
      })}
      noValidate
      className="space-y-4"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          label="First name"
          error={errors.firstName?.message}
          {...register('firstName')}
        />
        <Input
          label="Last name"
          error={errors.lastName?.message}
          {...register('lastName')}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          label="Email"
          type="email"
          error={errors.email?.message}
          {...register('email')}
        />
        <Input label="Phone" type="tel" error={errors.phone?.message} {...register('phone')} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Select
          label="Department"
          error={errors.department?.message}
          {...register('department')}
        >
          <option value="">Select department</option>
          {departments.map((d) => (
            <option key={d.id} value={d.name}>
              {d.name}
            </option>
          ))}
        </Select>
        <Input
          label="Position"
          error={errors.position?.message}
          {...register('position')}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Input
          label="Salary (PKR)"
          type="number"
          error={errors.salary?.message}
          {...register('salary', { valueAsNumber: true })}
        />
        <Select label="Status" error={errors.status?.message} {...register('status')}>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </Select>
        <Input
          label="Join date"
          type="date"
          error={errors.joinDate?.message}
          {...register('joinDate')}
        />
      </div>

      <div className="flex justify-end gap-3 pt-2">
        {onCancel && (
          <Button type="button" variant="secondary" onClick={onCancel}>
            Cancel
          </Button>
        )}
        <Button type="submit" loading={isSubmitting}>
          {submitLabel}
        </Button>
      </div>
    </form>
  )
}