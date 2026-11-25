import { useMemo, useReducer } from 'react'
import type { ReactNode } from 'react'
import { TasksContext, tasksReducer } from './tasks-context'
import { initialTasks } from '../data/initialTasks'

export function TasksProvider({ children }: { children: ReactNode }) {
  const [tasks, dispatch] = useReducer(tasksReducer, initialTasks)

  // Memoized so consumers only re-render when tasks actually change
  const value = useMemo(() => ({ tasks, dispatch }), [tasks])

  return <TasksContext.Provider value={value}>{children}</TasksContext.Provider>
}