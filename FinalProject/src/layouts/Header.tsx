import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import Button from '../components/ui/Button'
import { useAuth } from '../hooks/useAuth'

export default function Header({ onMenuClick }: { onMenuClick: () => void }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    toast.success('Logged out')
    navigate('/login', { replace: true })
  }

  return (
    <header className="flex h-20 items-center justify-between border-b border-slate-200/80 bg-white/90 px-4 backdrop-blur md:px-8">
      <button
        type="button"
        onClick={onMenuClick}
        aria-label="Open menu"
        className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden"
      >
        ☰
      </button>

      <div className="hidden md:block">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-slate-400">Workspace</p>
        <h1 className="mt-0.5 text-lg font-semibold text-slate-900">Employee Management</h1>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden text-right sm:block">
          <p className="text-sm font-semibold text-slate-800">{user?.name}</p>
          <p className="text-xs text-slate-400">Administrator</p>
        </div>
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-sm font-bold text-white">
          {user?.name?.charAt(0).toUpperCase() ?? 'A'}
        </div>
        <Button variant="secondary" onClick={handleLogout} className="rounded-xl">
          Logout
        </Button>
      </div>
    </header>
  )
}