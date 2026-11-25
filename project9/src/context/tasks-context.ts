import { createContext } from 'react'
import type { Dispatch } from 'react'
import type { ColumnId, Task } from '../types'

export type TaskAction =
  | { type: 'ADD'; task: Task }
  | { type: 'UPDATE'; id: string; changes: Partial<Omit<Task, 'id'>> }
  | { type: 'DELETE'; id: string }
  | { type: 'MOVE'; id: string; status: ColumnId }

export function tasksReducer(state: Task[], action: TaskAction): Task[] {
  switch (action.type) {
    case 'ADD':
      return [...state, action.task]
    case 'UPDATE':
      return state.map((t) => (t.id === action.id ? { ...t, ...action.changes } : t))
    case 'DELETE':
      return state.filter((t) => t.id !== action.id)
    case 'MOVE':
      return state.map((t) => (t.id === action.id ? { ...t, status: action.status } : t))
  }
}

export interface TasksContextValue {
  tasks: Task[]
  dispatch: Dispatch<TaskAction>
}

export const TasksContext = createContext<TasksContextValue | null>(null)