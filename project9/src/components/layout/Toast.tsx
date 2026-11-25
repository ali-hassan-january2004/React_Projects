import { useEffect } from 'react'
import { useUI } from '../../hooks/useUI'

export function Toast() {
  const { toast, dismissToast } = useUI()

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(dismissToast, 3500)
    return () => clearTimeout(timer)
  }, [toast, dismissToast])

  if (!toast) return null

  return (
    <div
      role="status"
      className="fixed bottom-6 right-6 z-50 max-w-sm rounded-lg bg-slate-800 px-4 py-3 text-sm text-white shadow-lg"
    >
      {toast.message}
    </div>
  )
}