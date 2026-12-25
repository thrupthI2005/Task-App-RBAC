import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import Sidebar from '../components/Sidebar'
import BottomNav from '../components/BottomNav'
import { ToastProvider } from '../context/ToastContext'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'
import { getActiveProjectId } from '../utils/storage'

export default function AppLayout() {
  const { user, isLoading } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    if (isLoading || !user) return

    const activeProjectId = getActiveProjectId()
    if (!activeProjectId) return

    const shouldRestore = location.pathname === '/' || location.pathname === '/dashboard'
    if (shouldRestore) {
      navigate(`/projects/${activeProjectId}`, { replace: true })
    }
  }, [isLoading, user, location.pathname, navigate])

  const { theme, toggleTheme } = useTheme()

  return (
    <ToastProvider>
      <div className={`flex min-h-screen transition-colors duration-200 ${theme === 'dark' ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
        <button
          type="button"
          onClick={toggleTheme}
          className={`fixed left-3 top-3 z-20 rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide shadow-sm transition ${theme === 'dark' ? 'border-slate-700 bg-slate-900/80 text-slate-200 hover:bg-slate-800' : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'}`}
        >
          {theme === 'dark' ? 'Light' : 'Dark'}
        </button>
        {/* Sidebar — desktop only */}
        <div className="hidden md:flex">
          <Sidebar />
        </div>
        {/* Main content */}
        <main className="flex-1 overflow-auto pb-16 md:pb-0">
          <Outlet />
        </main>
      </div>
      {/* Bottom nav — mobile only */}
      <div className="md:hidden">
        <BottomNav />
      </div>
    </ToastProvider>
  )
}
