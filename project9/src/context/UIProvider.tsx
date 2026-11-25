import { useCallback, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { UIContext } from './ui-context'
import type { ModalState, ToastState } from './ui-context'
import type { PriorityFilter } from '../types'

export function UIProvider({ children }: { children: ReactNode }) {
  const [search, setSearch] = useState('')
  const [priorityFilter, setPriorityFilter] = useState<PriorityFilter>('all')
  const [modal, setModal] = useState<ModalState>(null)
  const [toast, setToast] = useState<ToastState | null>(null)

  const openCreate = useCallback(() => setModal({ mode: 'create' }), [])
  const openEdit = useCallback((taskId: string) => setModal({ mode: 'edit', taskId }), [])
  const closeModal = useCallback(() => setModal(null), [])
  const showToast = useCallback((message: string) => setToast({ id: Date.now(), message }), [])
  const dismissToast = useCallback(() => setToast(null), [])

  const value = useMemo(
    () => ({
      search,
      setSearch,
      priorityFilter,
      setPriorityFilter,
      modal,
      openCreate,
      openEdit,
      closeModal,
      toast,
      showToast,
      dismissToast,
    }),
    [search, priorityFilter, modal, toast, openCreate, openEdit, closeModal, showToast, dismissToast],
  )

  return <UIContext.Provider value={value}>{children}</UIContext.Provider>
}