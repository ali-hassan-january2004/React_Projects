import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import DeleteConfirmModal from '../components/employees/DeleteConfirmModal'
import StatusBadge from '../components/employees/StatusBadge'
import Button from '../components/ui/Button'
import EmptyState from '../components/ui/EmptyState'
import ErrorState from '../components/ui/ErrorState'
import Spinner from '../components/ui/Spinner'
import { useEmployees } from '../hooks/useEmployees'
import { formatCurrency, formatDate } from '../utils/formatDate'

export default function EmployeeDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { employees, status, error, reload, deleteEmployee } = useEmployees()
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [deleting, setDeleting] = useState(false)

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

  const handleDelete = async () => {
    setDeleting(true)
    try {
      await deleteEmployee(employee.id)
      toast.success('Employee deleted')
      navigate('/employees', { replace: true })
    } catch {
      toast.error('Could not delete employee')
      setDeleting(false)
    }
  }

  const details: [string, string][] = [
    ['Email', employee.email],
    ['Phone', employee.phone],
    ['Department', employee.department],
    ['Position', employee.position],
    ['Salary', formatCurrency(employee.salary)],
    ['Join date', formatDate(employee.joinDate)],
  ]

  return (
    <div className="mx-auto max-w-3xl">
      <Link to="/employees" className="text-sm text-blue-600 hover:underline">
        ← Back to employees
      </Link>

      <div className="mt-4 rounded-lg bg-white p-6 shadow-sm">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <h2 className="text-2xl font-bold text-gray-900">
              {employee.firstName} {employee.lastName}
            </h2>
            <StatusBadge status={employee.status} />
          </div>
          <div className="flex gap-3">
            <Link
              to={`/employees/${employee.id}/edit`}
              className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Edit
            </Link>
            <Button variant="danger" onClick={() => setConfirmOpen(true)}>
              Delete
            </Button>
          </div>
        </div>

        <dl className="grid gap-4 sm:grid-cols-2">
          {details.map(([label, value]) => (
            <div key={label}>
              <dt className="text-sm text-gray-500">{label}</dt>
              <dd className="font-medium text-gray-900">{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      {confirmOpen && (
        <DeleteConfirmModal
          employee={employee}
          loading={deleting}
          onConfirm={handleDelete}
          onCancel={() => setConfirmOpen(false)}
        />
      )}
    </div>
  )
}