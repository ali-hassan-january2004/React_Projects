import { useMemo } from 'react'
import StatCard from '../components/dashboard/StatCard'
import ErrorState from '../components/ui/ErrorState'
import Spinner from '../components/ui/Spinner'
import { useDepartments } from '../hooks/useDepartments'
import { useEmployees } from '../hooks/useEmployees'
import { countNewJoiners } from '../utils/stats'

export default function DashboardPage() {
  const { employees, status, error, reload } = useEmployees()
  const { departments } = useDepartments()

  const stats = useMemo(
    () => ({
      total: employees.length,
      active: employees.filter((e) => e.status === 'active').length,
      newJoiners: countNewJoiners(employees),
    }),
    [employees],
  )

  if (status === 'loading') return <Spinner label="Loading dashboard..." />
  if (status === 'error') {
    return <ErrorState message={error ?? 'Failed to load data'} onRetry={reload} />
  }

  return (
    <div className="mx-auto max-w-7xl">
      <div className="mb-7 flex items-end justify-between">
        <div>
          <p className="text-sm font-medium text-blue-600">Overview</p>
          <h2 className="mt-1 text-3xl font-bold tracking-tight text-slate-950">Dashboard</h2>
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total employees" value={stats.total} tone="blue" />
        <StatCard label="Active employees" value={stats.active} tone="emerald" />
        <StatCard label="Departments" value={departments.length} tone="violet" />
        <StatCard label="New joiners" value={stats.newJoiners} hint="Last 30 days" tone="amber" />
      </div>
    </div>
  )
}