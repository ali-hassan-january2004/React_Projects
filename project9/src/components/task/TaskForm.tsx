import { useState } from 'react'
import type { FormEvent } from 'react'
import { PRIORITIES } from '../../types'
import type { Priority, Task } from '../../types'
import { Button } from '../ui/Button'

export interface TaskFormValues {
  title: string
  description: string
  priority: Priority
}

interface TaskFormProps {
  task?: Task
  onSubmit: (values: TaskFormValues) => void
  onCancel: () => void
}

export function TaskForm({ task, onSubmit, onCancel }: TaskFormProps) {
  // Initial values come from props only once. The parent uses `key`
  // to remount this form when the task changes, so state resets cleanly.
  const [title, setTitle] = useState(task?.title ?? '')
  const [description, setDescription] = useState(task?.description ?? '')
  const [priority, setPriority] = useState<Priority>(task?.priority ?? 'medium')

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const trimmed = title.trim()
    if (!trimmed) return
    onSubmit({ title: trimmed, description: description.trim(), priority })
  }

  const inputClass =
    'w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3 py-2.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100'

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="task-title" className="mb-1.5 block text-xs font-semibold text-slate-600">
          Title
        </label>
        <input
          id="task-title"
          autoFocus
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className={inputClass}
          placeholder="What needs to be done?"
          required
        />
      </div>

      <div>
        <label htmlFor="task-description" className="mb-1.5 block text-xs font-semibold text-slate-600">
          Description
        </label>
        <textarea
          id="task-description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
          className={`${inputClass} resize-y`}
          placeholder="Optional details..."
        />
      </div>

      <div>
        <label htmlFor="task-priority" className="mb-1.5 block text-xs font-semibold text-slate-600">
          Priority
        </label>
        <select
          id="task-priority"
          value={priority}
          onChange={(e) => setPriority(e.target.value as Priority)}
          className={`${inputClass} capitalize`}
        >
          {PRIORITIES.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
      </div>

      <div className="flex justify-end gap-2 border-t border-slate-100 pt-4">
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">{task ? 'Save changes' : 'Create task'}</Button>
      </div>
    </form>
  )
}