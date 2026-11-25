import { createContext } from 'react'
import type { PriorityFilter } from '../types'

export type ModalState = { mode: 'create' } | { mode: 'edit'; taskId: string } | null

export interface ToastState {
  id: number
  message: string
}

export interface UIContextValue {
  search: string
  setSearch: (value: string) => void
  priorityFilter: PriorityFilter
  setPriorityFilter: (value: PriorityFilter) => void
  modal: ModalState
  openCreate: () => void
  openEdit: (taskId: string) => void
  closeModal: () => void
  toast: ToastState | null
  showToast: (message: string) => void
  dismissToast: () => void
}

export const UIContext = createContext<UIContextValue | null>(null)