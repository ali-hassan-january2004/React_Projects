import { TasksProvider } from './context/TasksProvider'
import { UIProvider } from './context/UIProvider'
import { Header } from './components/layout/Header'
import { Toast } from './components/layout/Toast'
import { SearchBar } from './components/toolbar/SearchBar'
import { PriorityFilter } from './components/toolbar/PriorityFilter'
import { Board } from './components/board/Board'
import { TaskModal } from './components/task/TaskModal'

export default function App() {
  return (
    <TasksProvider>
      <UIProvider>
        <div className="min-h-screen bg-[#f5f7fb] text-slate-800">
          <Header />
          <main className="mx-auto max-w-[1440px] px-5 py-6 sm:px-8 lg:py-8">
            <div className="mb-5 flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-indigo-600">
                  Workspace
                </p>
                <h2 className="mt-1 text-xl font-semibold tracking-tight text-slate-900">
                  Your task board
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Keep priorities clear and work moving forward.
                </p>
              </div>
              <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:flex-row sm:items-center">
                <SearchBar />
                <PriorityFilter />
              </div>
            </div>
            <Board />
          </main>
          <TaskModal />
          <Toast />
        </div>
      </UIProvider>
    </TasksProvider>
  )
}