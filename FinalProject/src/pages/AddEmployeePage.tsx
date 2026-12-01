import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import EmployeeForm from '../components/employees/EmployeeForm'
import { useDepartments } from '../hooks/useDepartments'
import { useEmployees } from '../hooks/useEmployees'
import type { EmployeeFormValues } from '../schemas/employee.schema'

export default function AddEmployeePage() {
  const navigate = useNavigate()
  const { addEmployee } = useEmployees()
  const { departments } = useDepartments()

  const handleSubmit = async (values: EmployeeFormValues) => {
    try {
      await addEmployee(values)
      toast.success('Employee added')
      navigate('/employees')
    } catch {
      toast.error('Could not add employee')
    }
  }

  return (
    <div className="mx-auto max-w-3xl">
      <h2 className="mb-6 text-2xl font-bold text-gray-900">Add employee</h2>
      <div className="rounded-lg bg-white p-6 shadow-sm">
        <EmployeeForm
          departments={departments}
          submitLabel="Add employee"
          onSubmit={handleSubmit}
          onCancel={() => navigate('/employees')}
        />
      </div>
    </div>
  )
}