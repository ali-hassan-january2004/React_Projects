import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import DeleteConfirmModal from '../components/employees/DeleteConfirmModal'
import EmployeeFilters from '../components/employees/EmployeeFilters'
import EmployeeTable from '../components/employees/EmployeeTable'
import Pagination from '../components/employees/Pagination'
import SearchBar from '../components/employees/SearchBar'
import Button from '../components/ui/Button'
import EmptyState from '../components/ui/EmptyState'
import ErrorState from '../components/ui/ErrorState'
import Spinner from '../components/ui/Spinner'
import { useDebounce } from '../hooks/useDebounce'
import { useDepartments } from '../hooks/useDepartments'
import { useEmployees } from '../hooks/useEmployees'
import { usePagination } from '../hooks/usePagination'
import type { Employee, EmployeeStatus } from '../types/employee'
import { PAGE_SIZE } from '../utils/constants'
import { sortEmployees, type SortDirection, type SortKey } from '../utils/sortEmployees'

export default function EmployeesPage() {
  const { employees, status, error, reload, deleteEmployee } = useEmployees()
  const { departments } = useDepartments()

  const [search, setSearch] = useState('')
  const [department, setDepartment] = useState('')
  const [statusFilter, setStatusFilter] = useState<'' | EmployeeStatus>('')
  const [sortKey, setSortKey] = useState<SortKey>('name')
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc')
  const [employeeToDelete, setEmployeeToDelete] = useState<Employee | null>(null)
  const [deleting, setDeleting] = useState(false)

  const debouncedSearch = useDebounce(search, 300)

  const filtered = useMemo(() => {
    const term = debouncedSearch.trim().toLowerCase()
    return employees.filter((e) => {
      const matchesSearch =
        !term ||
        `${e.firstName} ${e.lastName} ${e.email} ${e.position}`.toLowerCase().includes(term)
      const matchesDepartment = !department || e.department === department
      const matchesStatus = !statusFilter || e.status === statusFilter
      return matchesSearch && matchesDepartment && matchesStatus
    })
  }, [employees, debouncedSearch, department, statusFilter])

  const sorted = useMemo(
    () => sortEmployees(filtered, sortKey, sortDirection),
    [filtered, sortKey, sortDirection],
  )

  const { page, setPage, totalPages, pageItems } = usePagination(sorted, PAGE_SIZE)

  const handleSearch = (value: string) => {
    setSearch(value)
    setPage(1)
  }

  const handleDepartment = (value: string) => {
    setDepartment(value)
    setPage(1)
  }

  const handleStatus = (value: '' | EmployeeStatus) => {
    setStatusFilter(value)
    setPage(1)
  }

  const clearFilters = () => {
    setSearch('')
    setDepartment('')
    setStatusFilter('')
    setPage(1)
  }

  const handleSort = (key: SortKey) => {
    if (key === sortKey) {
      setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortKey(key)
      setSortDirection('asc')
    }
  }

  const confirmDelete = async () => {
    if (!employeeToDelete) return
    setDeleting(true)
    try {
      await deleteEmployee(employeeToDelete.id)
      toast.success('Employee deleted')
      setEmployeeToDelete(null)
    } catch {
      toast.error('Could not delete employee')
    } finally {
      setDeleting(false)
    }
  }

  const addButton = (
    <Link
      to="/employees/new"
      className="inline-flex rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 hover:-translate-y-0.5 hover:bg-blue-700"
    >
      Add employee
    </Link>
  )

  let content
  if (status === 'loading') {
    content = <Spinner label="Loading employees..." />
  } else if (status === 'error') {
    content = <ErrorState message={error ?? 'Failed to load employees'} onRetry={reload} />
  } else if (employees.length === 0) {
    content = (
      <EmptyState
        title="No employees yet"
        description="Add your first employee to get started."
        action={addButton}
      />
    )
  } else if (sorted.length === 0) {
    content = (
      <EmptyState
        title="No matching employees"
        description="Try a different search or clear the filters."
        action={
          <Button variant="secondary" onClick={clearFilters}>
            Clear filters
          </Button>
        }
      />
    )
  } else {
    content = (
      <>
        <EmployeeTable
          employees={pageItems}
          sortKey={sortKey}
          sortDirection={sortDirection}
          onSort={handleSort}
          onDelete={setEmployeeToDelete}
        />
        <Pagination
          page={page}
          totalPages={totalPages}
          totalItems={sorted.length}
          pageSize={PAGE_SIZE}
          onPageChange={setPage}
        />
      </>
    )
  }

  return (
    <div className="mx-auto max-w-7xl space-y-5">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-sm font-medium text-blue-600">Team directory</p>
          <h2 className="mt-1 text-3xl font-bold tracking-tight text-slate-950">Employees</h2>
        </div>
        {addButton}
      </div>

      <SearchBar value={search} onChange={handleSearch} />
      <EmployeeFilters
        departments={departments}
        department={department}
        status={statusFilter}
        onDepartmentChange={handleDepartment}
        onStatusChange={handleStatus}
        onClear={clearFilters}
      />

      {content}

      {employeeToDelete && (
        <DeleteConfirmModal
          employee={employeeToDelete}
          loading={deleting}
          onConfirm={confirmDelete}
          onCancel={() => setEmployeeToDelete(null)}
        />
      )}
    </div>
  )
}