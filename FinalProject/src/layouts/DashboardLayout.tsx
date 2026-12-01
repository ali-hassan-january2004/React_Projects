import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { EmployeesProvider } from '../context/EmployeesContext'
import Header from './Header'
import Sidebar from './Sidebar'

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <EmployeesProvider>
      <div className="flex h-screen bg-transparent">
        <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
          <Header onMenuClick={() => setSidebarOpen(true)} />
          <main className="flex-1 overflow-y-auto p-4 md:p-6">
            <Outlet />
          </main>
        </div>
      </div>
    </EmployeesProvider>
  )
}