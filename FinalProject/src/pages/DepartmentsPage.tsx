import DepartmentCard from '../components/departments/DepartmentCard'
import EmptyState from '../components/ui/EmptyState'
import ErrorState from '../components/ui/ErrorState'
import Spinner from '../components/ui/Spinner'
import { useDepartments } from '../hooks/useDepartments'
import { useEmployees } from '../hooks/useEmployees'

export default function DepartmentsPage() {
  const { departments, loading, error, reload } = useDepartments()
  const { employees } = useEmployees()

  let content
  if (loading) {
    content = <Spinner label="Loading departments..." />
  } else if (error) {
    content = <ErrorState message={error} onRetry={reload} />
  } else if (departments.length === 0) {
    content = <EmptyState title="No departments found" />
  } else {
    content = (
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {departments.map((department) => (
          <DepartmentCard
            key={department.id}
            department={department}
            employeeCount={employees.filter((e) => e.department === department.name).length}
          />
        ))}
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-7xl">
      <div className="mb-7">
        <p className="text-sm font-medium text-blue-600">Organization</p>
        <h2 className="mt-1 text-3xl font-bold tracking-tight text-slate-950">Departments</h2>
      </div>
      {content}
    </div>
  )
}