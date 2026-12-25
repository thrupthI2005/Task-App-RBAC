import { NavLink, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'
import { projectService } from '../services/project.service'
import { Project } from '../types'

const adminItems = [
  { to: '/admin/users', label: 'Users', icon: '◎' },
  { to: '/admin/projects', label: 'All Projects', icon: '◻' },
]

export default function Sidebar() {
  const { user, logout } = useAuth()
  const { theme } = useTheme()
  const navigate = useNavigate()
  const [projects, setProjects] = useState<Project[]>([])
  const [projectsOpen, setProjectsOpen] = useState(true)

  useEffect(() => {
    projectService.list().then((res) => setProjects(res.data.data)).catch(() => {})
  }, [])

  const handleLogout = () => {
    logout()
    navigate('/auth/login')
  }

  return (
    <aside className={`w-60 min-h-screen flex flex-col border-r transition-colors duration-200 ${theme === 'dark' ? 'border-slate-800 bg-slate-900 text-slate-100' : 'border-gray-200 bg-white text-slate-900'}`}>
      {/* Logo */}
      <div className={`h-16 flex items-center px-6 border-b shrink-0 ${theme === 'dark' ? 'border-slate-800' : 'border-gray-200'}`}>
        <span className="text-lg font-bold text-primary-600">PMS</span>
        <span className={`ml-2 text-sm font-medium ${theme === 'dark' ? 'text-slate-400' : 'text-gray-500'}`}>Project Manager</span>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 px-3 space-y-0.5 overflow-y-auto">
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              isActive
                ? 'bg-primary-50 text-primary-600 dark:bg-slate-800 dark:text-primary-400'
                : theme === 'dark'
                  ? 'text-slate-300 hover:bg-slate-800'
                  : 'text-gray-600 hover:bg-gray-100'
            }`
          }
        >
          <span className="text-base">▣</span>
          Dashboard
        </NavLink>

        <NavLink
          to="/tickets"
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              isActive
                ? 'bg-primary-50 text-primary-600 dark:bg-slate-800 dark:text-primary-400'
                : theme === 'dark'
                  ? 'text-slate-300 hover:bg-slate-800'
                  : 'text-gray-600 hover:bg-gray-100'
            }`
          }
        >
          <span className="text-base">◈</span>
          My Tickets
        </NavLink>

        {/* Projects accordion */}
        <div>
          <button
            onClick={() => setProjectsOpen((o) => !o)}
            className={`flex items-center justify-between w-full px-3 py-2 rounded-lg text-sm font-medium transition-colors ${theme === 'dark' ? 'text-slate-300 hover:bg-slate-800' : 'text-gray-600 hover:bg-gray-100'}`}
          >
            <div className="flex items-center gap-3">
              <span className="text-base">◫</span>
              Projects
            </div>
            <svg
              className={`w-3.5 h-3.5 text-gray-400 transition-transform duration-150 ${projectsOpen ? 'rotate-90' : ''}`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {projectsOpen && (
            <div className={`ml-3 mt-0.5 pl-3 border-l space-y-0.5 ${theme === 'dark' ? 'border-slate-800' : 'border-gray-200'}`}>
              <NavLink
                to="/projects"
                end
                className={({ isActive }) =>
                  `flex items-center gap-2 px-2 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    isActive
                      ? 'bg-primary-50 text-primary-600'
                      : 'text-gray-500 hover:bg-gray-100 hover:text-gray-700'
                  }`
                }
              >
                All Projects
              </NavLink>
              {projects.map((p) => (
                <NavLink
                  key={p.id}
                  to={`/projects/${p.id}`}
                  className={({ isActive }) =>
                    `flex items-center px-2 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                      isActive
                        ? 'bg-primary-50 text-primary-600 dark:bg-slate-800 dark:text-primary-400'
                        : theme === 'dark'
                          ? 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                          : 'text-gray-500 hover:bg-gray-100 hover:text-gray-700'
                    }`
                  }
                >
                  <span className="truncate" title={p.name}>{p.name}</span>
                </NavLink>
              ))}
            </div>
          )}
        </div>

        {user?.role === 'super_admin' && (
          <>
            <div className={`pt-4 pb-1 px-3 text-xs font-semibold uppercase tracking-wider ${theme === 'dark' ? 'text-slate-500' : 'text-gray-400'}`}>
              Admin
            </div>
            {adminItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-primary-50 text-primary-600 dark:bg-slate-800 dark:text-primary-400'
                      : theme === 'dark'
                        ? 'text-slate-300 hover:bg-slate-800'
                        : 'text-gray-600 hover:bg-gray-100'
                  }`
                }
              >
                <span className="text-base">{item.icon}</span>
                {item.label}
              </NavLink>
            ))}
          </>
        )}
      </nav>

      {/* User info */}
      <div className={`border-t p-4 shrink-0 ${theme === 'dark' ? 'border-slate-800' : 'border-gray-200'}`}>
        <div className="flex items-center gap-3 mb-3">
          <div className="w-8 h-8 rounded-full bg-primary-600 flex items-center justify-center text-white text-sm font-bold">
            {user?.name.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <p className={`text-sm font-medium truncate ${theme === 'dark' ? 'text-slate-100' : 'text-gray-900'}`}>{user?.name}</p>
            <p className={`text-xs capitalize ${theme === 'dark' ? 'text-slate-400' : 'text-gray-500'}`}>{user?.role.replace('_', ' ')}</p>
          </div>
        </div>
        <div className="space-y-2">
          <button
            onClick={handleLogout}
            className={`w-full text-left text-sm px-2 py-1.5 rounded transition-colors ${theme === 'dark' ? 'text-slate-200 hover:bg-slate-800 hover:text-white' : 'text-gray-500 hover:bg-gray-100 hover:text-gray-900'}`}
          >
            Sign out
          </button>
        </div>
      </div>
    </aside>
  )
}
