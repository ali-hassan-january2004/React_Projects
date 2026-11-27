import { useFormContext } from 'react-hook-form';
import FormField from '@/components/ui/FormField';
import { notBlank, notInPast } from '@/validation/rules';
import type { Department, NewEmployee } from '@/types/employee';

const departments: Department[] = ['Engineering', 'HR', 'Sales', 'Finance'];

export default function StepJob() {
  const {
    register,
    formState: { errors },
  } = useFormContext<NewEmployee>();

  return (
    <>
      <FormField label="Department" htmlFor="department" error={errors.department}>
        <select id="department" {...register('department', { required: 'Select a department' })}>
          <option value="">Select…</option>
          {departments.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
      </FormField>

      <FormField label="Role" htmlFor="role" error={errors.role}>
        <input id="role" {...register('role', { required: 'Role is required', validate: notBlank })} />
      </FormField>

      <FormField label="Salary" htmlFor="salary" error={errors.salary}>
        <input
          id="salary"
          type="number"
          {...register('salary', {
            valueAsNumber: true,
            required: 'Salary is required',
            min: { value: 1000, message: 'Minimum salary is 1000' },
            max: { value: 1000000, message: 'Maximum salary is 1,000,000' },
          })}
        />
      </FormField>

      <FormField label="Start date" htmlFor="startDate" error={errors.startDate}>
        <input
          id="startDate"
          type="date"
          {...register('startDate', { required: 'Start date is required', validate: notInPast })}
        />
      </FormField>
    </>
  );
}