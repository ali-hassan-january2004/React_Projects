export type ColumnId = 'todo' | 'in-progress' | 'review' | 'done'
export type Priority = 'low' | 'medium' | 'high'
export type PriorityFilter = Priority | 'all'

export interface Task {
  id: string
  title: string
  description: string
  priority: Priority
  status: ColumnId // single source of truth for which column a task is in
}

export interface ColumnConfig {
  id: ColumnId
  title: string
  accent: string
}

export const COLUMNS: ColumnConfig[] = [
  { id: 'todo', title: 'Todo', accent: 'bg-slate-400' },
  { id: 'in-progress', title: 'In Progress', accent: 'bg-blue-500' },
  { id: 'review', title: 'Review', accent: 'bg-amber-500' },
  { id: 'done', title: 'Done', accent: 'bg-emerald-500' },
]

export const PRIORITIES: Priority[] = ['low', 'medium', 'high']