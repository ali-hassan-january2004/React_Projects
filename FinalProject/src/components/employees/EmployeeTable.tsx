import { Link } from 'react-router-dom'
import type { Employee } from '../../types/employee'
import { formatCurrency, formatDate } from '../../utils/formatDate'
import type { SortDirection, SortKey } from '../../utils/sortEmployees'
import StatusBadge from './StatusBadge'

interface EmployeeTableProps {
  employees: Employee[]
  sortKey: SortKey
  sortDirection: SortDirection
  onSort: (key: SortKey) => void
  onDelete: (employee: Employee) => void
}

interface HeaderProps {
  label: string
  column: SortKey
  sortKey: SortKey
  sortDirection: SortDirection
  onSort: (key: SortKey) => void
  className?: string
}

function SortableHeader({
  label,
  column,
  sortKey,
  sortDirection,
  onSort,
  className = '',
}: HeaderProps) {
  const active = sortKey === column
  const ariaSort = active ? (sortDirection === 'asc' ? 'ascending' : 'descending') : 'none'

  return (
    <th scope="col" aria-sort={ariaSort} className={`px-4 py-3 text-left ${className}`}>
      <button
        type="button"
        onClick={() => onSort(column)}
        className="flex items-center gap-1 font-semibold"
      >
        {label}
        <span aria-hidden="true">{active ? (sortDirection === 'asc' ? '▲' : '▼') : ''}</span>
      </button>
    </th>
  )
}

export default function EmployeeTable({
  employees,
  sortKey,
  sortDirection,
  onSort,
  onDelete,
}: EmployeeTableProps) {
  const headerProps = { sortKey, sortDirection, onSort }

  return (
    <div className="overflow-hidden overflow-x-auto rounded-2xl border border-slate-200/70 bg-white shadow-[0_8px_30px_rgba(15,23,42,0.04)]">
      <table className="min-w-full text-sm">
        <thead className="border-b border-slate-200 bg-slate-50/80 text-slate-600">
          <tr>
            <SortableHeader label="Name" column="name" {...headerProps} />
            <SortableHeader label="Department" column="department" {...headerProps} />
            <th scope="col" className="hidden px-4 py-3 text-left font-semibold md:table-cell">
              Position
            </th>
            <SortableHeader
              label="Salary"
              column="salary"
              className="hidden lg:table-cell"
              {...headerProps}
            />
            <SortableHeader
              label="Joined"
              column="joinDate"
              className="hidden md:table-cell"
              {...headerProps}
            />
            <SortableHeader label="Status" column="status" {...headerProps} />
            <th scope="col" className="px-4 py-3 text-right font-semibold">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {employees.map((employee) => {
            const fullName = `${employee.firstName} ${employee.lastName}`
            return (
              <tr key={employee.id} className="transition hover:bg-blue-50/30">
                <td className="px-4 py-3">
                  <div className="font-medium text-gray-900">{fullName}</div>
                  <div className="text-xs text-gray-500">{employee.email}</div>
                </td>
                <td className="px-4 py-3">{employee.department}</td>
                <td className="hidden px-4 py-3 md:table-cell">{employee.position}</td>
                <td className="hidden px-4 py-3 lg:table-cell">
                  {formatCurrency(employee.salary)}
                </td>
                <td className="hidden px-4 py-3 md:table-cell">
                  {formatDate(employee.joinDate)}
                </td>
                <td className="px-4 py-3">
                  <StatusBadge status={employee.status} />
                </td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-3">
                    <Link
                      to={`/employees/${employee.id}`}
                      aria-label={`View ${fullName}`}
                      className="text-blue-600 hover:underline"
                    >
                      View
                    </Link>
                    <Link
                      to={`/employees/${employee.id}/edit`}
                      aria-label={`Edit ${fullName}`}
                      className="text-blue-600 hover:underline"
                    >
                      Edit
                    </Link>
                    <button
                      type="button"
                      onClick={() => onDelete(employee)}
                      aria-label={`Delete ${fullName}`}
                      className="text-red-600 hover:underline"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}