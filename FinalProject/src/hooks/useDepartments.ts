import { useCallback, useEffect, useState } from 'react'
import { getDepartments } from '../api/departments.api'
import type { Department } from '../types/department'

interface DepartmentsState {
  departments: Department[]
  loading: boolean
  error: string | null
}

export function useDepartments() {
  const [state, setState] = useState<DepartmentsState>({
    departments: [],
    loading: true,
    error: null,
  })

  const load = useCallback(async () => {
    try {
      const departments = await getDepartments()
      setState({ departments, loading: false, error: null })
    } catch (error) {
      setState((prev) => ({
        ...prev,
        loading: false,
        error: error instanceof Error ? error.message : 'Failed to load departments',
      }))
    }
  }, [])

  useEffect(() => {
    void load()
  }, [load])

  const reload = useCallback(() => {
    setState((prev) => ({ ...prev, loading: true, error: null }))
    void load()
  }, [load])

  return { ...state, reload }
}