import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

const Layout = ({ children }) => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <button
            onClick={() => navigate('/dashboard')}
            className="text-2xl font-bold text-primary-700 hover:text-primary-800 cursor-pointer"
          >
            GlobeTrotter
          </button>
          <nav className="flex items-center gap-6">
            <button
              onClick={() => navigate('/dashboard')}
              className="text-sm text-gray-700 hover:text-gray-900"
            >
              Dashboard
            </button>
            <button
              onClick={() => navigate('/trips')}
              className="text-sm text-gray-700 hover:text-gray-900"
            >
              My Trips
            </button>
            <span className="text-gray-700">
              {user?.firstName} {user?.lastName}
            </span>
            <button
              onClick={handleLogout}
              className="px-4 py-2 text-sm text-gray-700 hover:text-gray-900"
            >
              Logout
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  )
}

export default Layout

