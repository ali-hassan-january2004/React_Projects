import { useFormContext } from 'react-hook-form';
import FormField from '@/components/ui/FormField';
import { isEmailTaken } from '@/api/employeeApi';
import { EMAIL_REGEX, PHONE_REGEX, notBlank } from '@/validation/rules';
import type { NewEmployee } from '@/types/employee';

export default function StepPersonal() {
  const {
    register,
    formState: { errors },
  } = useFormContext<NewEmployee>();

  return (
    <>
      <FormField label="First name" htmlFor="firstName" error={errors.firstName}>
        <input
          id="firstName"
          {...register('firstName', {
            required: 'First name is required',
            minLength: { value: 2, message: 'At least 2 characters' },
            validate: notBlank,
          })}
        />
      </FormField>

      <FormField label="Last name" htmlFor="lastName" error={errors.lastName}>
        <input
          id="lastName"
          {...register('lastName', {
            required: 'Last name is required',
            minLength: { value: 2, message: 'At least 2 characters' },
            validate: notBlank,
          })}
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
                !(await isEmailTaken(value)) || 'This email is already registered',
            },
          })}
        />
      </FormField>

      <FormField label="Phone" htmlFor="phone" error={errors.phone}>
        <input
          id="phone"
          placeholder="+92 300 1234567"
          {...register('phone', {
            required: 'Phone is required',
            pattern: { value: PHONE_REGEX, message: 'Enter 10-15 digits (spaces, - and + allowed)' },
          })}
        />
      </FormField>
    </>
  );
}