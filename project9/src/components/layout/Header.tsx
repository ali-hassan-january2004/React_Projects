import { useTasks } from '../../hooks/useTasks'
import { useUI } from '../../hooks/useUI'
import { Button } from '../ui/Button'

export function Header() {
  const { tasks } = useTasks()
  const { openCreate } = useUI()

  const total = tasks.length
  const done = tasks.filter((t) => t.status === 'done').length
  const inProgress = tasks.filter((t) => t.status === 'in-progress').length
  const percent = total === 0 ? 0 : Math.round((done / total) * 100)

  return (
    <header className="border-b border-slate-200/80 bg-white shadow-sm">
      <div className="mx-auto max-w-[1440px] px-5 py-5 sm:px-8 sm:py-6 lg:py-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
              PROJECT WORKSPACE
            </div>
            <h1 className="text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
              Task Board
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              A clear view of what your team is working on.
            </p>
          </div>
          <Button onClick={openCreate} className="self-start sm:self-auto">
            <span aria-hidden="true" className="mr-1.5 text-base leading-none">+</span>
            New task
          </Button>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 px-2.5 py-2.5 sm:px-4">
            <p className="text-xs font-medium text-slate-500">Total tasks</p>
            <p className="mt-0.5 text-xl font-semibold tracking-tight text-slate-900">{total}</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 px-2.5 py-2.5 sm:px-4">
            <p className="text-xs font-medium text-slate-500">In progress</p>
            <p className="mt-0.5 text-xl font-semibold tracking-tight text-blue-700">{inProgress}</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 px-2.5 py-2.5 sm:px-4">
            <p className="text-xs font-medium text-slate-500">Completed</p>
            <p className="mt-0.5 text-xl font-semibold tracking-tight text-emerald-700">{done}</p>
          </div>
        </div>

        <div className="mt-4">
          <div className="mb-2 flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Overall completion</span>
            <span>{done} of {total} tasks · {percent}%</span>
          </div>
          <div
            className="h-2 overflow-hidden rounded-full bg-slate-100"
            role="progressbar"
            aria-label="Task completion"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={percent}
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all duration-500"
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>
      </div>
    </header>
  )
}