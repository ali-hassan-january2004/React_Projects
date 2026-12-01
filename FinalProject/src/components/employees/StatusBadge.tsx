import type { EmployeeStatus } from '../../types/employee'

export default function StatusBadge({ status }: { status: EmployeeStatus }) {
  const styles =
    status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-200 text-gray-700'

  return (
    <span className={`rounded-full px-2 py-1 text-xs font-medium capitalize ${styles}`}>
      {status}
    </span>
  )
}