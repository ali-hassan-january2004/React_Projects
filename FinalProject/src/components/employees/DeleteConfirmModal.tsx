import Button from '../ui/Button'
import Modal from '../ui/Modal'
import type { Employee } from '../../types/employee'

interface DeleteConfirmModalProps {
  employee: Employee
  loading: boolean
  onConfirm: () => void
  onCancel: () => void
}

export default function DeleteConfirmModal({
  employee,
  loading,
  onConfirm,
  onCancel,
}: DeleteConfirmModalProps) {
  return (
    <Modal title="Delete employee" onClose={onCancel}>
      <p className="text-sm text-gray-600">
        Are you sure you want to delete{' '}
        <strong>
          {employee.firstName} {employee.lastName}
        </strong>
        ? This cannot be undone.
      </p>
      <div className="mt-6 flex justify-end gap-3">
        <Button variant="secondary" onClick={onCancel} disabled={loading}>
          Cancel
        </Button>
        <Button variant="danger" onClick={onConfirm} loading={loading}>
          Delete
        </Button>
      </div>
    </Modal>
  )
}