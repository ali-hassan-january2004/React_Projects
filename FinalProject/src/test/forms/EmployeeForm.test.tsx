import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import EmployeeForm from '../../components/employees/EmployeeForm'

const departments = [
  { id: 1, name: 'Engineering', description: '' },
  { id: 2, name: 'Sales', description: '' },
]

function setup() {
  const onSubmit = vi.fn()
  render(<EmployeeForm departments={departments} submitLabel="Save" onSubmit={onSubmit} />)
  return { onSubmit }
}

describe('EmployeeForm', () => {
  it('shows validation errors and does not submit an empty form', async () => {
    const { onSubmit } = setup()

    await userEvent.click(screen.getByRole('button', { name: 'Save' }))

    expect(
      await screen.findByText('First name must be at least 2 characters'),
    ).toBeInTheDocument()
    expect(screen.getByText('Email is required')).toBeInTheDocument()
    expect(screen.getByText('Select a department')).toBeInTheDocument()
    expect(screen.getByText('Salary is required')).toBeInTheDocument()
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('submits valid values', async () => {
    const { onSubmit } = setup()
    const user = userEvent.setup()

    await user.type(screen.getByLabelText('First name'), 'Sara')
    await user.type(screen.getByLabelText('Last name'), 'Khan')
    await user.type(screen.getByLabelText('Email'), 'sara.khan@company.com')
    await user.type(screen.getByLabelText('Phone'), '03001234567')
    await user.selectOptions(screen.getByLabelText('Department'), 'Engineering')
    await user.type(screen.getByLabelText('Position'), 'Frontend Developer')
    await user.type(screen.getByLabelText(/salary/i), '120000')
    await user.type(screen.getByLabelText('Join date'), '2026-11-25')
    await user.click(screen.getByRole('button', { name: 'Save' }))

    await waitFor(() => expect(onSubmit).toHaveBeenCalledTimes(1))
    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({
        firstName: 'Sara',
        department: 'Engineering',
        salary: 120000,
        status: 'active',
      }),
    )
  })
})