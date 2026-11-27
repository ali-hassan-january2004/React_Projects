import { useFieldArray, useFormContext } from 'react-hook-form';
import FormField from '@/components/ui/FormField';
import { PHONE_REGEX, notBlank } from '@/validation/rules';
import type { NewEmployee } from '@/types/employee';

const MAX_CONTACTS = 3;

export default function StepEmergency() {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<NewEmployee>();

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'contacts',
    rules: { minLength: { value: 1, message: 'Add at least one emergency contact' } },
  });

  return (
    <>
      {fields.map((field, index) => (
        <fieldset key={field.id} className="contact">
          <legend>Contact {index + 1}</legend>

          <FormField label="Name" htmlFor={`contacts.${index}.name`} error={errors.contacts?.[index]?.name}>
            <input
              id={`contacts.${index}.name`}
              {...register(`contacts.${index}.name`, { required: 'Name is required', validate: notBlank })}
            />
          </FormField>

          <FormField label="Phone" htmlFor={`contacts.${index}.phone`} error={errors.contacts?.[index]?.phone}>
            <input
              id={`contacts.${index}.phone`}
              {...register(`contacts.${index}.phone`, {
                required: 'Phone is required',
                pattern: { value: PHONE_REGEX, message: 'Enter a valid phone number' },
              })}
            />
          </FormField>

          <FormField
            label="Relationship"
            htmlFor={`contacts.${index}.relationship`}
            error={errors.contacts?.[index]?.relationship}
          >
            <input
              id={`contacts.${index}.relationship`}
              {...register(`contacts.${index}.relationship`, { required: 'Relationship is required' })}
            />
          </FormField>

          <button
            type="button"
            className="button-danger"
            onClick={() => remove(index)}
            disabled={fields.length === 1}
          >
            Remove
          </button>
        </fieldset>
      ))}

      {errors.contacts?.root?.message && <p className="error">{errors.contacts.root.message}</p>}

      <button
        type="button"
        className="add-contact"
        onClick={() => append({ name: '', phone: '', relationship: '' })}
        disabled={fields.length >= MAX_CONTACTS}
      >
        + Add contact
      </button>
    </>
  );
}