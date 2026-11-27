import type { UseFormSetError } from 'react-hook-form';
import type { NewEmployee } from '@/types/employee';
import { ApiError } from './employeeApi';

// Maps server errors onto form fields. Returns the ApiError if it was one.
export function applyServerErrors(
  err: unknown,
  setError: UseFormSetError<NewEmployee>,
): ApiError | null {
  if (!(err instanceof ApiError)) {
    setError('root.server', { message: 'Something went wrong. Please try again.' });
    return null;
  }

  const fields = Object.keys(err.fieldErrors) as (keyof NewEmployee)[];
  if (fields.length === 0) {
    setError('root.server', { message: err.message });
  } else {
    fields.forEach((field) =>
      setError(field, { type: 'server', message: err.fieldErrors[field] }),
    );
  }
  return err;
}