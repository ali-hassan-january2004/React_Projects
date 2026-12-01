# Employee Management System

A React + TypeScript HR app for managing employees and departments, built as the final project of a 13-day React course.

## Features

- Login page with protected routes
- Dashboard layout with sidebar and header
- Statistics cards: total employees, active employees, departments, new joiners
- Employees table with search, filters, sorting and pagination
- Add, view, edit and delete employees
- Employee form validated with React Hook Form and Zod
- Departments page
- Loading, error and empty states
- Toast notifications
- Responsive layout for mobile and desktop
- Lazy-loaded pages

## Tech stack

React, TypeScript (strict), Vite, React Router, Context API + useReducer, React Hook Form, Zod, Tailwind CSS, react-hot-toast, json-server (mock REST API), Vitest, Testing Library, MSW, Playwright.

## Getting started

```bash
npm install
npm run api   # mock REST API on http://localhost:3001
npm run dev   # app on http://localhost:5173
```

Demo login: `admin@company.com` / `admin123`

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the Vite dev server |
| `npm run api` | Start json-server with `db.json` |
| `npm run build` | Type-check and build for production |
| `npm run lint` | Run ESLint |
| `npm test` | Run unit/component/form/API tests in watch mode |
| `npm run test:run` | Run those tests once |
| `npm run e2e` | Run Playwright end-to-end tests |

## Testing

- **Component tests:** `StatCard`, `EmployeeTable`
- **Form test:** `EmployeeForm` validation and submission
- **API tests:** employees API against an MSW mock server
- **End-to-end:** login/logout, route protection, add/search/delete an employee

`npm run e2e` starts the API and the dev server automatically if they are not running.

## Project structure

```
src/
  api/          fetch calls
  components/   ui, dashboard, employees, departments
  context/      auth and employees providers
  hooks/        custom hooks
  layouts/      dashboard shell
  pages/        route pages (lazy loaded)
  reducers/     employees reducer
  routes/       router and protected route
  schemas/      Zod schemas
  test/         unit, form and API tests
  types/        TypeScript types
  utils/        helpers
e2e/            Playwright tests
```

## Notes

Authentication is simulated against json-server for learning purposes. A real app would verify credentials on a server and issue a token.

## Demo

Add your demo video link here.