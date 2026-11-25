import { useUI } from '../../hooks/useUI'
import { PRIORITIES } from '../../types'
import type { PriorityFilter as PriorityFilterValue } from '../../types'

const options: PriorityFilterValue[] = ['all', ...PRIORITIES]

export function PriorityFilter() {
  const { priorityFilter, setPriorityFilter } = useUI()

  return (
    <div
      role="group"
      aria-label="Filter tasks by priority"
      className="flex w-full gap-1 rounded-xl bg-slate-100 p-1 sm:w-auto"
    >
      {options.map((option) => {
        const selected = priorityFilter === option
        return (
          <button
            key={option}
            type="button"
            aria-pressed={selected}
            onClick={() => setPriorityFilter(option)}
            className={`whitespace-nowrap rounded-lg px-2.5 py-2 text-xs font-medium capitalize transition sm:px-3 sm:text-sm ${
              selected
                ? 'bg-white text-indigo-700 shadow-sm ring-1 ring-slate-200/70'
                : 'text-slate-500 hover:bg-white/70 hover:text-slate-800'
            }`}
          >
            {option}
          </button>
        )
      })}
    </div>
  )
}