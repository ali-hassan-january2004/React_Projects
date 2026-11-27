import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import FormField from '@/components/ui/FormField';
import { getEmployee, isEmailTaken, updateEmployee } from '@/api/employeeApi';
import { applyServerErrors } from '@/api/applyServerErrors';
import { EMAIL_REGEX, PHONE_REGEX, notBlank } from '@/validation/rules';
import type { Department, Employee, NewEmployee } from '@/types/employee';

const departments: Department[] = ['Engineering', 'HR', 'Sales', 'Finance'];

const toFormValues = (employee: Employee): NewEmployee => ({
  firstName: employee.firstName,
  lastName: employee.lastName,
  email: employee.email,
  phone: employee.phone,
  department: employee.department,
  role: employee.role,
  salary: employee.salary,
  startDate: employee.startDate,
  contacts: employee.contacts,
});

interface EditEmployeeFormProps {
  id: number;
}

export default function EditEmployeeForm({ id }: EditEmployeeFormProps) {
  const [loadedId, setLoadedId] = useState<number | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const loading = loadedId !== id;

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isDirty, isSubmitting },
  } = useForm<NewEmployee>({ mode: 'onTouched' });

  // Load existing employee and fill the form
  useEffect(() => {
    let active = true;
    getEmployee(id)
      .then((employee) => {
        if (active) {
          reset(toFormValues(employee));
          setLoadError(null);
          setLoadedId(id);
        }
      })
      .catch((err: unknown) => {
        if (active) {
          setLoadError(err instanceof Error ? err.message : 'Could not load employee.');
          setLoadedId(id);
        }
      });

    return () => {
      active = false;
    };
  }, [id, reset]);

  const onSubmit = async (values: NewEmployee) => {
    setSaved(false);
    try {
      await updateEmployee(id, values);
      reset(values); // marks the form as clean again
      setSaved(true);
    } catch (err) {
      applyServerErrors(err, setError);
    }
  };

  if (loading) return <p>Loading…</p>;
  if (loadError) return <p className="error">{loadError}</p>;

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <FormField label="First name" htmlFor="firstName" error={errors.firstName}>
        <input
          id="firstName"
          {...register('firstName', { required: 'First name is required', minLength: { value: 2, message: 'At least 2 characters' }, validate: notBlank })}
        />
      </FormField>

      <FormField label="Last name" htmlFor="lastName" error={errors.lastName}>
        <input
          id="lastName"
          {...register('lastName', { required: 'Last name is required', minLength: { value: 2, message: 'At least 2 characters' }, validate: notBlank })}
        />
      </FormField>

      <FormField label="Email" htmlFor="email" error={errors.email}>
        <input
          id="email"
          type="email"
          {...register('email', {
            required: 'Email is required',
            pattern: { value: EMAIL_REGEX, message: 'Enter a valid email' },
            validate: {
              notTaken: async (value) =>
                !(await isEmailTaken(value, id)) || 'This email is already registered',
            },
          })}
        />
      </FormField>

      <FormField label="Phone" htmlFor="phone" error={errors.phone}>
        <input
          id="phone"
          {...register('phone', { required: 'Phone is required', pattern: { value: PHONE_REGEX, message: 'Enter a valid phone number' } })}
        />
      </FormField>

      <FormField label="Department" htmlFor="department" error={errors.department}>
        <select id="department" {...register('department', { required: 'Select a department' })}>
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
          })}
        />
      </FormField>

      {errors.root?.server && <p className="error">{errors.root.server.message}</p>}
      {saved && <p className="success">Changes saved ✔</p>}

      <div className="actions">
        <button type="submit" disabled={!isDirty || isSubmitting}>
          {isSubmitting ? 'Saving…' : 'Save changes'}
        </button>
        <button
          type="button"
          className="button-secondary"
          onClick={() => {
            getEmployee(id)
              .then((employee) => reset(toFormValues(employee)))
              .catch((err: unknown) => applyServerErrors(err, setError));
          }}
          disabled={!isDirty}
        >
          Reset
        </button>
      </div>
    </form>
  );
}