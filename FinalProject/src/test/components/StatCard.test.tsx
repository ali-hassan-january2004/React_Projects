import { render, screen } from '@testing-library/react'
import StatCard from '../../components/dashboard/StatCard'

describe('StatCard', () => {
  it('renders the label, value and hint', () => {
    render(<StatCard label="Total employees" value={42} hint="All time" />)

    expect(screen.getByText('Total employees')).toBeInTheDocument()
    expect(screen.getByText('42')).toBeInTheDocument()
    expect(screen.getByText('All time')).toBeInTheDocument()
  })
})