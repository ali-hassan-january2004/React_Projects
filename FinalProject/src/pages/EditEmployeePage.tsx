import { Link, useNavigate, useParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import EmployeeForm from '../components/employees/EmployeeForm'
import EmptyState from '../components/ui/EmptyState'
import ErrorState from '../components/ui/ErrorState'
import Spinner from '../components/ui/Spinner'
import { useDepartments } from '../hooks/useDepartments'
import { useEmployees } from '../hooks/useEmployees'
import type { EmployeeFormValues } from '../schemas/employee.schema'

export default function EditEmployeePage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { employees, status, error, reload, updateEmployee } = useEmployees()
  const { departments } = useDepartments()

  if (status === 'loading') return <Spinner label="Loading employee..." />
  if (status === 'error') {
    return <ErrorState message={error ?? 'Failed to load employee'} onRetry={reload} />
  }

  const employee = employees.find((e) => e.id === Number(id))
  if (!employee) {
    return (
      <EmptyState
        title="Employee not found"
        action={
          <Link to="/employees" className="text-blue-600 hover:underline">
            Back to employees
          </Link>
        }
      />
    )
  }

  const handleSubmit = async (values: EmployeeFormValues) => {
    try {
      await updateEmployee(employee.id, values)
      toast.success('Employee updated')
      navigate(`/employees/${employee.id}`)
    } catch {
      toast.error('Could not update employee')
    }
  }

  return (
    <div className="mx-auto max-w-3xl">
      <h2 className="mb-6 text-2xl font-bold text-gray-900">
        Edit {employee.firstName} {employee.lastName}
      </h2>
      <div className="rounded-lg bg-white p-6 shadow-sm">
        <EmployeeForm
          departments={departments}
          submitLabel="Save changes"
          defaultValues={employee}
          onSubmit={handleSubmit}
          onCancel={() => navigate(-1)}
        />
      </div>
    </div>
  )
}