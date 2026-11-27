# React Projects

A collection of React projects built while learning React step by step, from the basics
to advanced state management and forms. Every project lives in its own folder and builds on the
concepts of the previous ones.

**Stack:** React, TypeScript, Vite, Tailwind CSS, React Hook Form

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

## Running a Project

```bash
cd <project-folder>
npm install
npm run dev
```

## Latest Project

**Employee Management Forms** (`project10`): a 3-step employee onboarding form and an
edit employee form built with React Hook Form and TypeScript strict mode. It covers
built-in, custom and async (email already taken) validation, dynamic emergency contacts
with field arrays, per-step validation in a multi-step form, and server error handling
on the edit form. See [`project10/README.md`](./project10/README.md) for details.

**Previous project:** Task Management Board (Kanban) (`project9`): drag tasks between
Todo, In Progress, Review and Done, with search, filters, a task modal, and optimistic
moves that roll back when the (fake) server fails.

## Author

Ali Hassan ([ali-hassan-january2004](https://github.com/ali-hassan-january2004))