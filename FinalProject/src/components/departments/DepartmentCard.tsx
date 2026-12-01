import type { Department } from '../../types/department'

interface DepartmentCardProps {
  department: Department
  employeeCount: number
}

export default function DepartmentCard({ department, employeeCount }: DepartmentCardProps) {
  return (
    <div className="rounded-2xl border border-slate-200/70 bg-white p-6 shadow-[0_8px_30px_rgba(15,23,42,0.04)] transition hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(15,23,42,0.08)]">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
        <span className="h-2.5 w-2.5 rounded-full bg-current" />
      </div>
      <h3 className="mt-4 text-lg font-semibold text-slate-950">{department.name}</h3>
      <p className="mt-1.5 text-sm leading-6 text-slate-500">{department.description}</p>
      <p className="mt-5 border-t border-slate-100 pt-4 text-sm font-semibold text-blue-600">
        {employeeCount} {employeeCount === 1 ? 'employee' : 'employees'}
      </p>
    </div>
  )
}