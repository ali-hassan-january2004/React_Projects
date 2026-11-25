import { useEffect } from 'react'
import { useTasks } from '../../hooks/useTasks'
import { useUI } from '../../hooks/useUI'
import { TaskForm } from './TaskForm'
import type { TaskFormValues } from './TaskForm'

export function TaskModal() {
  const { tasks, dispatch } = useTasks()
  const { modal, closeModal, showToast } = useUI()

  // Close on Escape (hooks must run before any early return)
  useEffect(() => {
    if (!modal) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [modal, closeModal])

  if (!modal) return null

  const task = modal.mode === 'edit' ? tasks.find((t) => t.id === modal.taskId) : undefined
  if (modal.mode === 'edit' && !task) return null // task was deleted

  const handleSubmit = (values: TaskFormValues) => {
    if (task) {
      dispatch({ type: 'UPDATE', id: task.id, changes: values })
    } else {
      dispatch({ type: 'ADD', task: { id: crypto.randomUUID(), status: 'todo', ...values } })
    }
    // Three state updates (tasks, modal, toast) are batched into ONE re-render
    closeModal()
    showToast(task ? 'Task updated' : 'Task created')
  }

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/40 p-4 backdrop-blur-sm"
      onClick={closeModal}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="task-modal-title"
        className="w-full max-w-md rounded-2xl border border-white/70 bg-white p-6 shadow-2xl shadow-slate-950/20"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="task-modal-title" className="mb-5 text-lg font-semibold tracking-tight text-slate-900">
          {task ? 'Edit task' : 'New task'}
        </h2>

        {/* key resets the form's internal state whenever a different task is opened */}
        <TaskForm
          key={modal.mode === 'edit' ? modal.taskId : 'new'}
          task={task}
          onSubmit={handleSubmit}
          onCancel={closeModal}
        />
      </div>
    </div>
  )
}