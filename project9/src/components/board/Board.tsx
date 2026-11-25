import { useMemo, useState } from 'react'
import { useTasks } from '../../hooks/useTasks'
import { useUI } from '../../hooks/useUI'
import { useOptimisticMove } from '../../hooks/useOptimisticMove'
import { filterTasks, groupByColumn } from '../../utils/taskHelpers'
import { COLUMNS } from '../../types'
import type { ColumnId } from '../../types'
import { Column } from './Column'

export function Board() {
  const { tasks } = useTasks()
  const { search, priorityFilter } = useUI()
  const moveTask = useOptimisticMove()

  // Lifted state: Board owns "what is being dragged" because
  // every Column and every TaskCard needs to know about it.
  const [draggedId, setDraggedId] = useState<string | null>(null)

  // Derived state: columns are computed from the single tasks array
  const grouped = useMemo(
    () => groupByColumn(filterTasks(tasks, search, priorityFilter)),
    [tasks, search, priorityFilter],
  )

  function handleDrop(columnId: ColumnId) {
    if (draggedId) void moveTask(draggedId, columnId)
    setDraggedId(null)
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {COLUMNS.map((column) => (
        <Column
          key={column.id}
          column={column}
          tasks={grouped[column.id]}
          draggedId={draggedId}
          onDragStart={setDraggedId}
          onDragEnd={() => setDraggedId(null)}
          onDrop={handleDrop}
          onMove={moveTask}
        />
      ))}
    </div>
  )
}