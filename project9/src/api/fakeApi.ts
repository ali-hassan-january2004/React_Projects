import type { ColumnId } from '../types'

// Pretends to be a server: waits 800ms, then fails about 30% of the time.
// The failures are on purpose so you can see optimistic rollback working.
export function moveTaskOnServer(taskId: string, status: ColumnId): Promise<void> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.3) {
        reject(new Error(`Server rejected move of ${taskId} to ${status}`))
      } else {
        resolve()
      }
    }, 800)
  })
}