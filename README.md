# React Projects

A collection of React projects built while learning React step by step, from the basics
to global state, advanced forms, testing and a complete capstone app. Every project lives
in its own folder and builds on the concepts of the previous ones.

**Stack:** React, TypeScript, Vite, Tailwind CSS, React Router, React Hook Form, Zod, Vitest, Testing Library, Playwright

## Projects

| # | Project | Folder | Main Concepts |
|---|---------|--------|---------------|
| 1 | Personal Portfolio | `project1` | JSX, functional components, splitting UI into components |
| 2 | ShopEase Product Catalog | `project2` | Props, composition, reusable components, CSS Modules |
| 3 | React State Quiz | `project3` | `useState`, events, conditional rendering, derived values |
| 4 | Student Registration App | `project4` | Lists and keys, forms, validation, lifting state up |
| 5 | Expense Tracker | `project5` | `useEffect`, `useRef`, localStorage, debounced search |
| 6 | Multi-Page Admin Dashboard | `project6` | React Router, protected routes, nested routes, URL filters |
| 7 | Product Inventory Dashboard | `project7` | REST API, fetch, CRUD, loading/error states, pagination |
| 8 | Shopping Cart Application | `project8` | Context API, `useReducer`, global state, custom hooks |
| 9 | Task Management Board (Kanban) | `project9` | State colocation, derived state, split contexts, optimistic updates |
| 10 | Employee Management Forms | `project10` | React Hook Form, TypeScript strict mode, utility types, custom and async validation, field arrays, multi-step forms, server errors |
| 11 | **Employee Management System (Final Project)** | `FinalProject` | Auth and protected routes, dashboard layout, full CRUD, table search/filter/sort/pagination, lazy loading, responsive design, component/form/API/e2e testing |

## Learning Path

1. **React basics:** components, JSX, SPA concepts, Vite + TypeScript setup
2. **Props and composition:** typed props, children, reusable UI, CSS Modules
3. **State with `useState`:** events, re-rendering, immutable updates, conditional rendering
4. **Lists and forms:** keys, controlled inputs, validation, lifting state up, Tailwind
5. **Side effects:** `useEffect`, dependency arrays, cleanup, `useRef`, localStorage
6. **Routing:** React Router, nested and protected routes, search params
7. **Data fetching:** REST, async/await, CRUD, error handling, pagination
8. **Global state:** Context API, `useReducer`, custom hooks
9. **State architecture:** where state lives, avoiding duplicates, derived state, splitting contexts, batching, `key` resets, optimistic updates and rollback
10. **Advanced forms:** React Hook Form, TypeScript strict mode, utility types (`Omit`, `Pick`, `Partial`), built-in and custom validation, async validation, dynamic field arrays, multi-step forms, edit forms and server errors
11. **Production-ready app:** performance optimization (lazy loading, memoization, debounced search), testing (component, form, API with MSW, and Playwright end-to-end), responsive design, and bringing every earlier concept together in one app

## Running a Project

```bash
cd <project-folder>
npm install
npm run dev
```

Some projects use a mock REST API (json-server). If a project has an `api` script, run it
in a second terminal with `npm run api`.

## Final Project

**Employee Management System** (`FinalProject`): a complete HR app to manage employees and
departments. It uses everything from the course: components, hooks, routing, Context +
`useReducer`, REST, React Hook Form, TypeScript, performance optimization and testing.

**Features**
- Login page with protected routes
- Dashboard layout with sidebar and header
- Statistics cards: total employees, active employees, departments, new joiners
- Employees table with search, filters, sorting and pagination
- Add, view, edit and delete employees
- Employee form with React Hook Form and Zod validation
- Departments page
- Loading, error and empty states
- Toast notifications
- Responsive design for mobile and desktop
- Lazy-loaded pages
- Tests: component, form, API and Playwright end-to-end

**Run it**
```bash
cd FinalProject
npm install
npm run api   # mock REST API on http://localhost:3001
npm run dev   # app on http://localhost:5173
```
Demo login: `admin@company.com` / `admin123`

**Run the tests**
```bash
npm run test:run   # component, form and API tests
npm run e2e        # Playwright end-to-end tests
```

See [`FinalProject/README.md`](./FinalProject/README.md) for the full details.

## Previous Projects

**Employee Management Forms** (`project10`): a 3-step employee onboarding form and an
edit employee form built with React Hook Form and TypeScript strict mode. It covers
built-in, custom and async (email already taken) validation, dynamic emergency contacts
with field arrays, per-step validation in a multi-step form, and server error handling
on the edit form. See [`project10/README.md`](./project10/README.md).

**Task Management Board (Kanban)** (`project9`): drag tasks between Todo, In Progress,
Review and Done, with search, filters, a task modal, and optimistic moves that roll back
when the (fake) server fails.

## Author

Ali Hassan ([ali-hassan-january2004](https://github.com/ali-hassan-january2004))