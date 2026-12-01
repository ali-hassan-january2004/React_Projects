import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import EmployeeTable from '../../components/employees/EmployeeTable'
import { mockEmployees } from '../mocks/handlers'

function setup() {
  const onSort = vi.fn()
  const onDelete = vi.fn()

  render(
    <MemoryRouter>
      <EmployeeTable
        employees={mockEmployees}
        sortKey="name"
        sortDirection="asc"
        onSort={onSort}
        onDelete={onDelete}
      />
    </MemoryRouter>,
  )

  return { onSort, onDelete }
}

describe('EmployeeTable', () => {
  it('renders a row for each employee', () => {
    setup()

    expect(screen.getByText('Sara Khan')).toBeInTheDocument()
    expect(screen.getByText('Bilal Hussain')).toBeInTheDocument()
  })

  it('marks the active sort column', () => {
    setup()

    expect(screen.getByRole('columnheader', { name: 'Name' })).toHaveAttribute(
      'aria-sort',
      'ascending',
    )
  })

  it('calls onSort when a sortable header is clicked', async () => {
    const { onSort } = setup()

    await userEvent.click(screen.getByRole('button', { name: 'Department' }))

    expect(onSort).toHaveBeenCalledWith('department')
  })

  it('calls onDelete with the employee', async () => {
    const { onDelete } = setup()

    await userEvent.click(screen.getByRole('button', { name: 'Delete Sara Khan' }))

    expect(onDelete).toHaveBeenCalledWith(mockEmployees[0])
  })
})