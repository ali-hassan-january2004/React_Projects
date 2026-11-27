# Employee Management Forms

A React + TypeScript app with two forms:

1. **Onboarding form:** a 3-step wizard to add a new employee.
2. **Edit employee form:** loads an existing employee, lets you change fields, and handles server errors.

The backend is a fake in-memory API, so no server is needed.

**Stack:** React, Vite, TypeScript (strict mode), React Hook Form, React Router, plain CSS

## What I Learned

- TypeScript strict mode
- Utility types (`Omit`, `Pick`, `Partial`)
- React Hook Form setup
- Built-in validation rules
- Custom validation rules
- Async validation
- Error messages
- Dynamic forms (field arrays)
- Multi-step forms
- Edit forms and server errors

## Getting Started

```bash
cd project10
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

### Starting from scratch

```bash
npm create vite@latest project10 -- --template react-ts
cd project10
npm install
npm install react-hook-form react-router-dom
npm install -D @types/node
```

Then add the `@/` path alias:

`vite.config.ts`
```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: { alias: { '@': path.resolve(__dirname, './src') } },
})
```

`tsconfig.app.json`
```json
{
  "compilerOptions": {
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "baseUrl": ".",
    "paths": { "@/*": ["src/*"] }
  }
}
```

## Scripts

| Command           | What it does                 |
| ----------------- | ---------------------------- |
| `npm run dev`     | Start the dev server         |
| `npm run build`   | Type-check and build         |
| `npm run preview` | Preview the production build |

## Routes

| Path                  | Page               |
| --------------------- | ------------------ |
| `/`                   | Onboarding form    |
| `/employees/:id/edit` | Edit employee form |

## Project Structure

```
src/
├── api/
│   ├── employeeApi.ts        # Fake API: create, get, update, email check, ApiError
│   └── applyServerErrors.ts  # Maps server errors onto form fields
├── components/
│   ├── ui/
│   │   ├── FormField.tsx     # Label + input + error message wrapper
│   │   └── StepIndicator.tsx # Shows current step of the wizard
│   └── forms/
│       ├── onboarding/
│       │   ├── OnboardingForm.tsx  # Parent: owns the form and step state
│       │   ├── StepPersonal.tsx    # Step 1: name, email, phone
│       │   ├── StepJob.tsx         # Step 2: department, role, salary, start date
│       │   └── StepEmergency.tsx   # Step 3: dynamic emergency contacts
│       └── EditEmployeeForm.tsx    # Edit form with server errors
├── pages/
│   ├── OnboardingPage.tsx
│   └── EditEmployeePage.tsx
├── types/
│   └── employee.ts           # Employee type + utility-type variants
├── validation/
│   └── rules.ts              # Reusable custom validation rules
├── App.tsx                   # Routes
├── index.css                 # Styles
└── main.tsx                  # Entry point
```

## Where Each Topic Lives

| Topic                     | File(s)                                                       |
| ------------------------- | ------------------------------------------------------------- |
| TypeScript strict mode    | `tsconfig.app.json`                                           |
| Utility types             | `types/employee.ts`                                           |
| React Hook Form setup     | `OnboardingForm.tsx`, `EditEmployeeForm.tsx`                  |
| Built-in validation       | `required`, `minLength`, `min`, `max`, `pattern` in all steps |
| Custom validation         | `validation/rules.ts` (`notBlank`, `notInPast`)               |
| Async validation          | `validate.notTaken` on email, using `isEmailTaken`            |
| Error messages            | `FormField.tsx` and each rule's message                       |
| Dynamic forms             | `StepEmergency.tsx` (`useFieldArray`)                         |
| Multi-step forms          | `OnboardingForm.tsx` (`trigger` per step + `FormProvider`)    |
| Edit forms, server errors | `EditEmployeeForm.tsx`, `applyServerErrors.ts`                |

## Utility Types

Defined in `types/employee.ts`:

```ts
type NewEmployee = Omit<Employee, 'id'>;      // create form values
type EmployeeUpdate = Partial<NewEmployee>;   // any subset, for updates
type EmployeeSummary = Pick<Employee, 'id' | 'firstName' | 'lastName' | 'email'>;
```

## How the Multi-Step Form Works

1. `OnboardingForm` creates one `useForm<NewEmployee>()` and shares it with `FormProvider`.
2. Each step reads the same form with `useFormContext<NewEmployee>()`.
3. Clicking **Next** calls `trigger(fieldsForThisStep)`. The step only advances if those fields are valid.
4. On the last step, `handleSubmit` validates everything and calls `createEmployee`.

## How Server Errors Work

- The API throws `ApiError`, which can carry `fieldErrors` (for example `{ email: '...' }`).
- `applyServerErrors` turns them into `setError('email', ...)` for field errors, or `setError('root.server', ...)` for general errors.
- Field errors show under the input. General errors show above the buttons.
- In the onboarding form, an email error sends the user back to step 1.

## Try It Out

| Topic              | How to test                                                        |
| ------------------ | ------------------------------------------------------------------ |
| Built-in rules     | Leave fields empty and click **Next**                              |
| Custom rules       | Enter only spaces in a name, or choose a past start date           |
| Async validation   | Enter `ali@company.com` as email and wait for "already registered" |
| Field array        | In step 3, add and remove emergency contacts (min 1, max 3)        |
| Multi-step         | **Next** only works when the current step is valid                 |
| Server error       | In the edit form, set last name to `fail`                          |
| Field server error | In the edit form, change the email to one that already exists      |

## Adding a New Field

1. Add it to `Employee` in `types/employee.ts`.
2. Add it to `defaultValues` in `OnboardingForm.tsx`.
3. Add an input with `register(...)` in the right step and in `EditEmployeeForm.tsx`.
4. Add the field name to `stepFields` so the step validates it.

## Conventions

- No `any`. Types come from `types/employee.ts`.
- Reusable rules go in `validation/rules.ts`, not inline.
- API calls only in `api/`, never inside components.
- Every field is wrapped in `FormField` for consistent error display.

## Troubleshooting

- **`@/` imports fail:** check the alias in both `vite.config.ts` and `tsconfig.app.json`, then restart the dev server.
- **`Cannot find module 'path'`:** run `npm install -D @types/node`.
- **Data resets on refresh:** expected. The fake API keeps data in memory only.