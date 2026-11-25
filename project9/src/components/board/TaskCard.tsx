import { useTasks } from '../../hooks/useTasks'
import { useUI } from '../../hooks/useUI'
import { COLUMNS } from '../../types'
import type { ColumnId, Priority, Task } from '../../types'

const priorityStyles: Record<Priority, string> = {
  low: 'bg-emerald-50 text-emerald-700 ring-emerald-600/15',
  medium: 'bg-amber-50 text-amber-700 ring-amber-600/15',
  high: 'bg-rose-50 text-rose-700 ring-rose-600/15',
}

interface TaskCardProps {
  task: Task
  isDragging: boolean
  onDragStart: (taskId: string) => void
  onDragEnd: () => void
  onMove: (taskId: string, status: ColumnId) => void
}

export function TaskCard({ task, isDragging, onDragStart, onDragEnd, onMove }: TaskCardProps) {
  const { dispatch } = useTasks()
  const { openEdit } = useUI()

  function handleDelete() {
    if (window.confirm(`Delete "${task.title}"?`)) {
      dispatch({ type: 'DELETE', id: task.id })
    }
  }

  return (
    <article
      draggable
      onDragStart={(e) => {
        e.dataTransfer.setData('text/plain', task.id) // needed for Firefox
        e.dataTransfer.effectAllowed = 'move'
        onDragStart(task.id)
      }}
      onDragEnd={onDragEnd}
      className={`group cursor-grab rounded-xl border border-slate-200/90 bg-white p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md active:cursor-grabbing ${
        isDragging ? 'opacity-40' : 'opacity-100'
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-sm font-semibold leading-5 text-slate-900">{task.title}</h3>
        <span
          className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold capitalize ring-1 ${priorityStyles[task.priority]}`}
        >
          {task.priority}
        </span>
      </div>

      {task.description && (
        <p className="mt-2 line-clamp-2 text-xs leading-5 text-slate-500">{task.description}</p>
      )}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
        <select
          value={task.status}
          onChange={(e) => onMove(task.id, e.target.value as ColumnId)}
          aria-label="Move task to column"
          className="max-w-full rounded-lg border border-slate-200 bg-slate-50 px-2 py-1.5 text-xs font-medium text-slate-600 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
        >
          {COLUMNS.map((col) => (
            <option key={col.id} value={col.id}>
              {col.title}
            </option>
          ))}
        </select>

        <div className="flex gap-1">
          <button
            type="button"
            onClick={() => openEdit(task.id)}
            aria-label={`Edit ${task.title}`}
            className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-500 transition hover:bg-indigo-50 hover:text-indigo-700"
          >
            Edit
          </button>
          <button
            type="button"
            onClick={handleDelete}
            aria-label={`Delete ${task.title}`}
            className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-500 transition hover:bg-rose-50 hover:text-rose-700"
          >
            Delete
          </button>
        </div>
      </div>
    </article>
  )
}