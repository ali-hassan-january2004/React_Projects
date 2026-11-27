import { useState } from 'react';
import { FormProvider, useForm, type DefaultValues, type FieldPath } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import StepIndicator from '@/components/ui/StepIndicator';
import StepPersonal from './StepPersonal';
import StepJob from './StepJob';
import StepEmergency from './StepEmergency';
import { createEmployee } from '@/api/employeeApi';
import { applyServerErrors } from '@/api/applyServerErrors';
import type { NewEmployee } from '@/types/employee';

const stepTitles = ['Personal', 'Job', 'Contacts'];

// Which fields to validate before moving on from each step
const stepFields: FieldPath<NewEmployee>[][] = [
  ['firstName', 'lastName', 'email', 'phone'],
  ['department', 'role', 'salary', 'startDate'],
  ['contacts'],
];

const defaultValues: DefaultValues<NewEmployee> = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  role: '',
  startDate: '',
  contacts: [{ name: '', phone: '', relationship: '' }],
};

export default function OnboardingForm() {
  const [step, setStep] = useState(0);
  const navigate = useNavigate();

  const methods = useForm<NewEmployee>({ defaultValues, mode: 'onTouched' });
  const {
    handleSubmit,
    trigger,
    setError,
    formState: { errors, isSubmitting },
  } = methods;

  const next = async () => {
    const valid = await trigger(stepFields[step]);
    if (valid) setStep((s) => s + 1);
  };

  const back = () => setStep((s) => s - 1);

  const onSubmit = async (data: NewEmployee) => {
    try {
      const created = await createEmployee(data);
      navigate(`/employees/${created.id}/edit`);
    } catch (err) {
      const apiError = applyServerErrors(err, setError);
      if (apiError?.fieldErrors.email) setStep(0); // jump to the step with the error
    }
  };

  return (
    <FormProvider {...methods}>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <StepIndicator steps={stepTitles} current={step} />

        {step === 0 && <StepPersonal />}
        {step === 1 && <StepJob />}
        {step === 2 && <StepEmergency />}

        {errors.root?.server && <p className="error">{errors.root.server.message}</p>}

        <div className="actions">
          {step > 0 && (
            <button type="button" className="button-secondary" onClick={back}>
              Back
            </button>
          )}
          {step < stepTitles.length - 1 ? (
            <button key="next" type="button" className="button-primary" onClick={next}>
              Next
            </button>
          ) : (
            <button key="submit" type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Saving…' : 'Create employee'}
            </button>
          )}
        </div>
      </form>
    </FormProvider>
  );
}