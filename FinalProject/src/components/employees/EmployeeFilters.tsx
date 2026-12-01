import Button from '../ui/Button'
import Select from '../ui/Select'
import type { Department } from '../../types/department'
import type { EmployeeStatus } from '../../types/employee'

interface EmployeeFiltersProps {
  departments: Department[]
  department: string
  status: '' | EmployeeStatus
  onDepartmentChange: (value: string) => void
  onStatusChange: (value: '' | EmployeeStatus) => void
  onClear: () => void
}

export default function EmployeeFilters({
  departments,
  department,
  status,
  onDepartmentChange,
  onStatusChange,
  onClear,
}: EmployeeFiltersProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      <Select
        label="Department"
        name="filter-department"
        value={department}
        onChange={(event) => onDepartmentChange(event.target.value)}
      >
        <option value="">All departments</option>
        {departments.map((d) => (
          <option key={d.id} value={d.name}>
            {d.name}
          </option>
        ))}
      </Select>

      <Select
        label="Status"
        name="filter-status"
        value={status}
        onChange={(event) => onStatusChange(event.target.value as '' | EmployeeStatus)}
      >
        <option value="">All statuses</option>
        <option value="active">Active</option>
        <option value="inactive">Inactive</option>
      </Select>

      <div className="flex items-end">
        <Button variant="secondary" onClick={onClear} className="w-full sm:w-auto">
          Clear filters
        </Button>
      </div>
    </div>
  )
}