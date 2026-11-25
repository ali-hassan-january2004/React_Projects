import { useCallback, useRef } from 'react'
import { useTasks } from './useTasks'
import { useUI } from './useUI'
import { moveTaskOnServer } from '../api/fakeApi'
import type { ColumnId } from '../types'

// Optimistic update: move the card in the UI immediately,
// then confirm with the "server". If the server fails, roll back.
export function useOptimisticMove() {
  const { tasks, dispatch } = useTasks()
  const { showToast } = useUI()
  const pendingMoves = useRef(new Map<string, symbol>())

  return useCallback(
    async (taskId: string, newStatus: ColumnId) => {
      const task = tasks.find((t) => t.id === taskId)
      if (!task || task.status === newStatus) return

      const previousStatus = task.status
      const moveToken = Symbol()
      pendingMoves.current.set(taskId, moveToken)

      // 1. Optimistic: update UI right away
      dispatch({ type: 'MOVE', id: taskId, status: newStatus })

      try {
        // 2. Ask the server
        await moveTaskOnServer(taskId, newStatus)
      } catch {
        if (pendingMoves.current.get(taskId) === moveToken) {
          // 3. Rollback only if this is still the latest move for this task.
          dispatch({ type: 'MOVE', id: taskId, status: previousStatus })
          showToast(`Couldn't move "${task.title}". Change was reverted.`)
        } else {
          showToast(`A previous move of "${task.title}" failed; the newer move was kept.`)
        }
      } finally {
        if (pendingMoves.current.get(taskId) === moveToken) {
          pendingMoves.current.delete(taskId)
        }
      }
    },
    [tasks, dispatch, showToast],
  )
}