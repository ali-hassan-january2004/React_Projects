import { useState } from 'react'
import type { FormEvent } from 'react'
import { Button } from '../ui/Button'

interface QuickAddFormProps {
  onAdd: (title: string) => void
  onCancel: () => void
}

export function QuickAddForm({ onAdd, onCancel }: QuickAddFormProps) {
  // Colocated state: only this form cares about the text being typed
  const [title, setTitle] = useState('')

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const trimmed = title.trim()
    if (!trimmed) return
    onAdd(trimmed)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <input
        autoFocus
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Task title..."
        aria-label="Task title"
        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
      />
      <div className="flex gap-2">
        <Button type="submit">Add</Button>
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  )
}