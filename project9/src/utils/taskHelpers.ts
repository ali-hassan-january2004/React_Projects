import type { ColumnId, PriorityFilter, Task } from '../types'

export function filterTasks(tasks: Task[], search: string, priority: PriorityFilter): Task[] {
  const query = search.trim().toLowerCase()

  return tasks.filter((task) => {
    const matchesPriority = priority === 'all' || task.priority === priority
    const matchesSearch =
      query === '' ||
      task.title.toLowerCase().includes(query) ||
      task.description.toLowerCase().includes(query)
    return matchesPriority && matchesSearch
  })
}

export function groupByColumn(tasks: Task[]): Record<ColumnId, Task[]> {
  const groups: Record<ColumnId, Task[]> = {
    todo: [],
    'in-progress': [],
    review: [],
    done: [],
  }
  for (const task of tasks) {
    groups[task.status].push(task)
  }
  return groups
}