# Task Management Board (Kanban)

A Kanban board where tasks move between **Todo**, **In Progress**, **Review** and **Done**.
Built with React, TypeScript, Vite and Tailwind CSS. The focus of this project is
**state architecture**: deciding where each piece of state should live and how to keep it
correct.

## Features

- Four columns: Todo, In Progress, Review, Done
- Drag and drop cards between columns (native HTML5 drag events)
- "Move to" dropdown on every card as a non-drag alternative
- Add tasks quickly from any column
- Create and edit tasks in a modal (title, description, priority)
- Delete tasks
- Search by title or description
- Filter by priority
- Live progress bar and task counts
- Optimistic moves with automatic rollback and an error toast when the fake server fails

## Tech Stack

- React + TypeScript (Vite)
- Tailwind CSS
- Context API + `useReducer`
- `clsx` for conditional class names

## Getting Started

```bash
npm install
npm run dev
```

Then open the local URL printed in the terminal.

## Project Structure

```
src/
├── types/             # Task, ColumnId, Priority types + COLUMNS config
├── data/              # Seed tasks
├── api/               # fakeApi.ts (delay + random failures)
├── context/
│   ├── tasks-context.ts    # TasksContext, reducer, action types
│   ├── TasksProvider.tsx   # Tasks state (useReducer)
│   ├── ui-context.ts       # UIContext types
│   └── UIProvider.tsx      # Search, filter, modal, toast
├── hooks/
│   ├── useTasks.ts
│   ├── useUI.ts
│   └── useOptimisticMove.ts
├── utils/             # filterTasks, groupByColumn
├── components/
│   ├── board/         # Board, Column, TaskCard
│   ├── task/          # TaskForm, TaskModal, QuickAddForm
│   ├── toolbar/       # SearchBar, PriorityFilter
│   ├── layout/        # Header, Toast
│   └── ui/            # Button
├── App.tsx
└── main.tsx
```

## Concepts Practiced

| Concept | Where |
|---|---|
| Choosing where state should live | Tasks are global (context); drag state is in `Board`; form text is local |
| State colocation | `Column` (`isOver`, `adding`) and `QuickAddForm` (`title`) keep their own state |
| Lifting state up | `Board` owns `draggedId` so all columns and cards can coordinate |
| Avoiding duplicate state | One flat `tasks` array; each task has a single `status` field |
| Derived state | Column lists, counts, filtered results and progress percent are computed, never stored |
| Splitting contexts | `TasksContext` (data) is separate from `UIContext` (search, filter, modal, toast) |
| State update batching | Saving in `TaskModal` updates tasks, closes the modal and shows a toast in one render |
| Resetting state with `key` | `TaskForm` and `QuickAddForm` remount with a new `key` to reset their state |
| Optimistic updates and rollback | `useOptimisticMove` moves the card instantly, then reverts if `fakeApi` rejects |

## How Optimistic Updates Work

1. The user moves a card.
2. The UI updates immediately (`MOVE` dispatched).
3. `fakeApi.moveTaskOnServer` runs (800ms, about 30% chance of failure).
4. On success, nothing more to do.
5. On failure, the card moves back to its previous column and a toast explains why.

The failures are intentional so the rollback is easy to see and test.

## Known Limitations

- Tasks are not persisted; a refresh resets the board to the seed data.
- If the same card is moved twice quickly and the first request fails, the rollback can
  override the second move.

## Ideas for Extending

- Track pending moves and show a "Saving..." state on the card
- Persist tasks in `localStorage`
- Reorder cards within a column
- Add due dates and sorting
- Replace the fake API with a real backend