import { useState } from 'react'
import { useTasks } from '../../hooks/useTasks'
import { QuickAddForm } from '../task/QuickAddForm'
import { TaskCard } from './TaskCard'
import type { ColumnConfig, ColumnId, Task } from '../../types'

interface ColumnProps {
  column: ColumnConfig
  tasks: Task[]
  draggedId: string | null
  onDragStart: (taskId: string) => void
  onDragEnd: () => void
  onDrop: (columnId: ColumnId) => void
  onMove: (taskId: string, status: ColumnId) => void
}

export function Column({ column, tasks, draggedId, onDragStart, onDragEnd, onDrop, onMove }: ColumnProps) {
  const { dispatch } = useTasks()

  // Colocated state: only this column needs these
  const [isOver, setIsOver] = useState(false)
  const [adding, setAdding] = useState(false)
  const [formKey, setFormKey] = useState(0)

  function handleAdd(title: string) {
    dispatch({
      type: 'ADD',
      task: {
        id: crypto.randomUUID(),
        title,
        description: '',
        priority: 'medium',
        status: column.id,
      },
    })
    // Changing the key throws away the old form and mounts a fresh, empty one.
    // Both updates are batched into a single re-render.
    setFormKey((k) => k + 1)
  }

  return (
    <section
      aria-label={`${column.title} tasks`}
      onDragOver={(e) => {
        if (draggedId === null) return
        e.preventDefault()
        setIsOver(true)
      }}
      onDragLeave={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setIsOver(false)
      }}
      onDrop={(e) => {
        e.preventDefault()
        setIsOver(false)
        onDrop(column.id)
      }}
      className={`flex min-h-[280px] flex-col rounded-2xl border p-3.5 transition-all ${
        isOver
          ? 'border-indigo-300 bg-indigo-50 ring-2 ring-indigo-200'
          : 'border-slate-200/80 bg-slate-100/80'
      }`}
    >
      <div className="mb-4 flex items-center gap-2.5 px-0.5">
        <span className={`h-2.5 w-2.5 rounded-full ${column.accent} ring-4 ring-white`} />
        <h2 className="text-sm font-semibold text-slate-800">{column.title}</h2>
        <span className="ml-auto rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-slate-500 shadow-sm">
          {tasks.length}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            isDragging={draggedId === task.id}
            onDragStart={onDragStart}
            onDragEnd={onDragEnd}
            onMove={onMove}
          />
        ))}

        {tasks.length === 0 && !adding && (
          <p className="rounded-xl border border-dashed border-slate-300 bg-white/50 px-3 py-8 text-center text-xs text-slate-400">
            No tasks here yet
          </p>
        )}
      </div>

      <div className="mt-3">
        {adding ? (
          <QuickAddForm key={formKey} onAdd={handleAdd} onCancel={() => setAdding(false)} />
        ) : (
          <button
            type="button"
            onClick={() => setAdding(true)}
            className="w-full rounded-xl border border-dashed border-slate-300 py-2.5 text-sm font-medium text-slate-500 transition hover:border-indigo-300 hover:bg-white hover:text-indigo-700"
          >
            <span aria-hidden="true" className="mr-1">+</span>
            Add task
          </button>
        )}
      </div>
    </section>
  )
}