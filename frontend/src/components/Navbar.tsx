import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { LogOut, Trophy, Home, Calendar, BarChart3, User, Menu, X, Plus, Settings } from 'lucide-react'

const Navbar: React.FC = () => {
  const { user, logout, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/')
    setIsMobileMenuOpen(false)
  }

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false)
  }

  return (
    <nav className="relative bg-white/10 backdrop-blur-md border-b border-white/20 shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 text-xl font-bold text-white hover:scale-105 transition-transform duration-200">
            <Trophy className="h-8 w-8 text-yellow-400" />
            <span className="bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
              Tournament Portal
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/" className="nav-link">
              <Home className="h-5 w-5" />
              <span>Home</span>
            </Link>

            <Link to="/tournaments" className="nav-link">
              <Calendar className="h-5 w-5" />
              <span>Tournaments</span>
            </Link>

            <Link to="/leaderboard" className="nav-link">
              <BarChart3 className="h-5 w-5" />
              <span>Leaderboard</span>
            </Link>

            {isAuthenticated ? (
              <div className="flex items-center space-x-4">
                <Link to="/dashboard" className="nav-link">
                  <User className="h-5 w-5" />
                  <span>Dashboard</span>
                </Link>

                {/* Admin Panel for ADMIN users */}
                {user?.role === 'ADMIN' && (
                  <Link to="/admin" className="nav-link">
                    <Settings className="h-5 w-5" />
                    <span>Admin Panel</span>
                  </Link>
                )}

                <div className="flex items-center space-x-3 px-3 py-2 bg-white/10 rounded-full border border-white/20">
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                    {user?.username?.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-white text-sm font-medium">{user?.username}</span>
                    <span className="badge-primary text-xs px-2 py-0.5">
                      {user?.role}
                    </span>
                  </div>
                </div>

                {/* Create Tournament Button */}
                <Link to="/create-tournament" className="btn-primary flex items-center space-x-2">
                  <Plus className="h-4 w-4" />
                  <span>Create Tournament</span>
                </Link>

                <button
                  onClick={handleLogout}
                  className="btn-danger"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <Link to="/login" className="btn-ghost">
                  Login
                </Link>
                <Link to="/register" className="btn-primary">
                  Register
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            className="md:hidden p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors duration-200"
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6 text-white" />
            ) : (
              <Menu className="h-6 w-6 text-white" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-md border-b border-white/20 shadow-xl animate-slide-in-left">
            <div className="px-4 py-6 space-y-4">
              <Link
                to="/"
                onClick={closeMobileMenu}
                className="flex items-center space-x-3 p-3 rounded-lg hover:bg-blue-50 transition-colors duration-200"
              >
                <Home className="h-5 w-5 text-blue-600" />
                <span className="text-gray-700 font-medium">Home</span>
              </Link>

              <Link
                to="/tournaments"
                onClick={closeMobileMenu}
                className="flex items-center space-x-3 p-3 rounded-lg hover:bg-blue-50 transition-colors duration-200"
              >
                <Calendar className="h-5 w-5 text-blue-600" />
                <span className="text-gray-700 font-medium">Tournaments</span>
              </Link>

              <Link
                to="/leaderboard"
                onClick={closeMobileMenu}
                className="flex items-center space-x-3 p-3 rounded-lg hover:bg-blue-50 transition-colors duration-200"
              >
                <BarChart3 className="h-5 w-5 text-blue-600" />
                <span className="text-gray-700 font-medium">Leaderboard</span>
              </Link>

              {isAuthenticated ? (
                <div className="space-y-3 pt-4 border-t border-gray-200">
                  <Link
                    to="/dashboard"
                    onClick={closeMobileMenu}
                    className="flex items-center space-x-3 p-3 rounded-lg hover:bg-blue-50 transition-colors duration-200"
                  >
                    <User className="h-5 w-5 text-blue-600" />
                    <span className="text-gray-700 font-medium">Dashboard</span>
                  </Link>

                  {/* Admin Panel for ADMIN users - Mobile */}
                  {user?.role === 'ADMIN' && (
                    <Link
                      to="/admin"
                      onClick={closeMobileMenu}
                      className="flex items-center space-x-3 p-3 rounded-lg hover:bg-blue-50 transition-colors duration-200"
                    >
                      <Settings className="h-5 w-5 text-blue-600" />
                      <span className="text-gray-700 font-medium">Admin Panel</span>
                    </Link>
                  )}

                  <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                      {user?.username?.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <div className="text-gray-900 font-medium">{user?.username}</div>
                      <div className="badge-primary text-xs">{user?.role}</div>
                    </div>
                  </div>

                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center justify-center space-x-2 p-3 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg transition-colors duration-200"
                  >
                    <LogOut className="h-5 w-5" />
                    <span className="font-medium">Logout</span>
                  </button>
                </div>
              ) : (
                <div className="flex flex-col space-y-3 pt-4 border-t border-gray-200">
                  <Link
                    to="/login"
                    onClick={closeMobileMenu}
                    className="btn-secondary text-center"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    onClick={closeMobileMenu}
                    className="btn-primary text-center"
                  >
                    Register
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar
