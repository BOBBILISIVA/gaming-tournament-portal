import React, { useState, useEffect } from 'react'
import { Users, Trophy, Calendar, BarChart3, Settings, Plus, Edit, Trash2, CheckCircle, XCircle } from 'lucide-react'
import toast from 'react-hot-toast'
import apiClient from '../utils/api'
import { useAuth } from '../context/AuthContext'

interface DashboardStats {
  totalTournaments: number
  activeTournaments: number
  completedTournaments: number
  totalUsers: number
  activeUsers: number
}

interface Tournament {
  id: number
  name: string
  description: string
  gameType: string
  status: 'UPCOMING' | 'REGISTRATION_OPEN' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED'
  maxParticipants: number
  currentParticipants: number
  participantIds: number[]
  entryFee: number
  prizePool: number
  startDate: string
  endDate: string
  registrationDeadline: string
  createdBy: number
}

interface User {
  id: number
  username: string
  email: string
  firstName: string
  lastName: string
  role: 'ADMIN' | 'ORGANIZER' | 'USER'
  createdAt: string
}

const AdminPanel: React.FC = () => {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState<'dashboard' | 'tournaments' | 'users' | 'create-tournament'>('dashboard')
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [tournaments, setTournaments] = useState<Tournament[]>([])
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [showCreateForm, setShowCreateForm] = useState(false)

  // Check if user is admin
  if (user?.role !== 'ADMIN') {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-white mb-4">Access Denied</h1>
          <p className="text-gray-400">You need admin privileges to access this page.</p>
        </div>
      </div>
    )
  }

  useEffect(() => {
    fetchDashboardData()
  }, [])

  useEffect(() => {
    if (activeTab === 'tournaments') {
      fetchTournaments()
    } else if (activeTab === 'users') {
      fetchUsers()
    }
  }, [activeTab])

  const fetchDashboardData = async () => {
    try {
      const response = await apiClient.get<DashboardStats>('/admin/dashboard/stats')
      setStats(response)
    } catch (error) {
      console.error('Failed to fetch dashboard stats:', error)
      toast.error('Failed to load dashboard data')
    } finally {
      setLoading(false)
    }
  }

  const fetchTournaments = async () => {
    try {
      const response = await apiClient.get<Tournament[]>('/admin/tournaments')
      setTournaments(response)
    } catch (error) {
      console.error('Failed to fetch tournaments:', error)
      toast.error('Failed to load tournaments')
    }
  }

  const fetchUsers = async () => {
    try {
      const response = await apiClient.get<User[]>('/admin/users')
      setUsers(response)
    } catch (error) {
      console.error('Failed to fetch users:', error)
      toast.error('Failed to load users')
    }
  }

  const updateTournamentStatus = async (tournamentId: number, status: string) => {
    try {
      await apiClient.put(`/admin/tournaments/${tournamentId}/status`, { status })
      toast.success('Tournament status updated successfully')
      fetchTournaments()
    } catch (error) {
      console.error('Failed to update tournament status:', error)
      toast.error('Failed to update tournament status')
    }
  }

  const endTournament = async (tournamentId: number) => {
    if (!confirm('Are you sure you want to end this tournament?')) {
      return
    }

    try {
      await apiClient.post(`/admin/tournaments/${tournamentId}/end`, {
        endedBy: user?.username,
        endedAt: new Date().toISOString()
      })
      toast.success('Tournament ended successfully')
      fetchTournaments()
    } catch (error) {
      console.error('Failed to end tournament:', error)
      toast.error('Failed to end tournament')
    }
  }

  const deleteTournament = async (tournamentId: number) => {
    if (!confirm('Are you sure you want to delete this tournament? This action cannot be undone.')) {
      return
    }

    try {
      await apiClient.delete(`/admin/tournaments/${tournamentId}`)
      toast.success('Tournament deleted successfully')
      fetchTournaments()
    } catch (error) {
      console.error('Failed to delete tournament:', error)
      toast.error('Failed to delete tournament')
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'REGISTRATION_OPEN':
        return 'bg-green-100 text-green-800'
      case 'IN_PROGRESS':
        return 'bg-blue-100 text-blue-800'
      case 'COMPLETED':
        return 'bg-gray-100 text-gray-800'
      case 'CANCELLED':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-yellow-100 text-yellow-800'
    }
  }

  const handleCreateTournament = () => {
    setShowCreateForm(true)
  }

  const handleTournamentCreated = () => {
    setShowCreateForm(false)
    fetchTournaments()
    fetchDashboardData()
    toast.success('Tournament created successfully!')
  }

  const renderDashboard = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white mb-6">Admin Dashboard</h2>
      
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <div className="flex items-center">
              <Trophy className="h-8 w-8 text-yellow-500" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-400">Total Tournaments</p>
                <p className="text-2xl font-bold text-white">{stats.totalTournaments}</p>
              </div>
            </div>
          </div>

          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <div className="flex items-center">
              <Calendar className="h-8 w-8 text-green-500" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-400">Active Tournaments</p>
                <p className="text-2xl font-bold text-white">{stats.activeTournaments}</p>
              </div>
            </div>
          </div>

          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <div className="flex items-center">
              <BarChart3 className="h-8 w-8 text-blue-500" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-400">Completed Tournaments</p>
                <p className="text-2xl font-bold text-white">{stats.completedTournaments}</p>
              </div>
            </div>
          </div>

          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <div className="flex items-center">
              <Users className="h-8 w-8 text-purple-500" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-400">Total Users</p>
                <p className="text-2xl font-bold text-white">{stats.totalUsers}</p>
              </div>
            </div>
          </div>

          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <div className="flex items-center">
              <CheckCircle className="h-8 w-8 text-green-500" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-400">Active Users</p>
                <p className="text-2xl font-bold text-white">{stats.activeUsers}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )

  const renderTournaments = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-white">Tournament Management</h2>
        <button
          onClick={handleCreateTournament}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2"
        >
          <Plus className="h-4 w-4" />
          <span>Create Tournament</span>
        </button>
      </div>

      <div className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-700">
            <thead className="bg-gray-900">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  Tournament
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  Participants
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  Prize Pool
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-gray-800 divide-y divide-gray-700">
              {tournaments.map((tournament) => (
                <tr key={tournament.id}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-white">{tournament.name}</div>
                      <div className="text-sm text-gray-400">{tournament.gameType}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <select
                      value={tournament.status}
                      onChange={(e) => updateTournamentStatus(tournament.id, e.target.value)}
                      className="bg-gray-700 text-white rounded px-2 py-1 text-sm border border-gray-600"
                    >
                      <option value="UPCOMING">Upcoming</option>
                      <option value="REGISTRATION_OPEN">Registration Open</option>
                      <option value="IN_PROGRESS">In Progress</option>
                      <option value="COMPLETED">Completed</option>
                      <option value="CANCELLED">Cancelled</option>
                    </select>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                    {tournament.currentParticipants}/{tournament.maxParticipants}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-green-400">
                    ${tournament.prizePool}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                    <button
                      onClick={() => endTournament(tournament.id)}
                      className="text-yellow-400 hover:text-yellow-300 p-1"
                      disabled={tournament.status === 'COMPLETED'}
                      title="End Tournament"
                    >
                      <CheckCircle className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => deleteTournament(tournament.id)}
                      className="text-red-400 hover:text-red-300 p-1"
                      title="Delete Tournament"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )

  const renderUsers = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white">User Management</h2>

      <div className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-700">
            <thead className="bg-gray-900">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  User
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  Role
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  Email
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  Joined
                </th>
              </tr>
            </thead>
            <tbody className="bg-gray-800 divide-y divide-gray-700">
              {users.map((user) => (
                <tr key={user.id}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-white">
                        {user.firstName} {user.lastName}
                      </div>
                      <div className="text-sm text-gray-400">{user.username}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      user.role === 'ADMIN' ? 'bg-purple-100 text-purple-800' :
                      user.role === 'ORGANIZER' ? 'bg-blue-100 text-blue-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                    {user.email}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                    {new Date(user.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
          <p className="text-gray-400 mt-4">Loading admin panel...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-900">
      <div className="flex">
        {/* Sidebar */}
        <div className="w-64 bg-gray-800 border-r border-gray-700 min-h-screen">
          <div className="p-6">
            <h1 className="text-xl font-bold text-white">Admin Panel</h1>
            <p className="text-sm text-gray-400 mt-1">Tournament Management</p>
          </div>
          <nav className="mt-6">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`w-full text-left px-6 py-3 text-sm font-medium flex items-center ${
                activeTab === 'dashboard'
                  ? 'bg-gray-700 text-white border-r-2 border-blue-500'
                  : 'text-gray-400 hover:text-white hover:bg-gray-700'
              }`}
            >
              <BarChart3 className="h-4 w-4 mr-3" />
              Dashboard
            </button>
            <button
              onClick={() => setActiveTab('tournaments')}
              className={`w-full text-left px-6 py-3 text-sm font-medium flex items-center ${
                activeTab === 'tournaments'
                  ? 'bg-gray-700 text-white border-r-2 border-blue-500'
                  : 'text-gray-400 hover:text-white hover:bg-gray-700'
              }`}
            >
              <Trophy className="h-4 w-4 mr-3" />
              Tournaments
            </button>
            <button
              onClick={() => setActiveTab('users')}
              className={`w-full text-left px-6 py-3 text-sm font-medium flex items-center ${
                activeTab === 'users'
                  ? 'bg-gray-700 text-white border-r-2 border-blue-500'
                  : 'text-gray-400 hover:text-white hover:bg-gray-700'
              }`}
            >
              <Users className="h-4 w-4 mr-3" />
              Users
            </button>
          </nav>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-8">
          {activeTab === 'dashboard' && renderDashboard()}
          {activeTab === 'tournaments' && renderTournaments()}
          {activeTab === 'users' && renderUsers()}
        </div>
      </div>

      {/* Tournament Creation Modal */}
      {showCreateForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-gray-800 rounded-lg p-6 w-full max-w-lg">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-white">Create New Tournament</h3>
              <button
                onClick={() => setShowCreateForm(false)}
                className="text-gray-400 hover:text-white"
              >
                <XCircle className="h-6 w-6" />
              </button>
            </div>
            <p className="text-gray-400 mb-4">
              As an admin, you can use the regular tournament creation page to create tournaments.
            </p>
            <div className="flex space-x-3">
              <button
                onClick={() => {
                  setShowCreateForm(false)
                  window.location.href = '/create-tournament'
                }}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
              >
                Go to Tournament Creation
              </button>
              <button
                onClick={() => setShowCreateForm(false)}
                className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default AdminPanel