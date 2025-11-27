import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { Trophy, Calendar, Users, TrendingUp, Plus, Settings } from 'lucide-react'
import toast from 'react-hot-toast'
import TournamentCreationForm from '../components/TournamentCreationForm'
import apiClient from '../utils/api'

interface UserStats {
  totalTournamentsPlayed: number
  totalMatchesPlayed: number
  totalWins: number
  winRate: number
}

interface UserTournament {
  id: number
  name: string
  status: string
  gameType: string
  startDate: string
  position?: number
}

const Dashboard: React.FC = () => {
  const { user } = useAuth()
  const [stats, setStats] = useState<UserStats | null>(null)
  const [tournaments, setTournaments] = useState<UserTournament[]>([])
  const [loading, setLoading] = useState(true)
  const [showTournamentForm, setShowTournamentForm] = useState(false)

  useEffect(() => {
    if (user) {
      fetchUserStats()
      fetchUserTournaments()
    }
  }, [user])

  const fetchUserStats = async () => {
    try {
      const data = await apiClient.get<UserStats>(`/users/${user?.id}/stats`)
      setStats(data)
    } catch (error) {
      toast.error('Failed to fetch user stats')
    }
  }

  const fetchUserTournaments = async () => {
    try {
      const data = await apiClient.get<UserTournament[]>(`/users/${user?.id}/tournaments`)
      setTournaments(data)
    } catch (error) {
      toast.error('Failed to fetch user tournaments')
    } finally {
      setLoading(false)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'IN_PROGRESS':
        return 'bg-blue-100 text-blue-800'
      case 'COMPLETED':
        return 'bg-green-100 text-green-800'
      case 'UPCOMING':
        return 'bg-yellow-100 text-yellow-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const handleTournamentCreated = () => {
    // Refresh tournaments list after successful creation
    fetchUserTournaments()
  }

  const handleCloseTournamentForm = () => {
    setShowTournamentForm(false)
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <div className="flex space-x-2">
          <button
            onClick={() => setShowTournamentForm(true)}
            className="btn-primary flex items-center space-x-2"
          >
            <Plus className="h-4 w-4" />
            <span>Create Tournament</span>
          </button>
          <button className="btn-secondary flex items-center space-x-2">
            <Settings className="h-4 w-4" />
            <span>Settings</span>
          </button>
        </div>
      </div>

      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg p-6">
        <h2 className="text-2xl font-bold mb-2">Welcome back, {user?.username}!</h2>
        <p className="text-blue-100">
          {user?.role === 'ADMIN' && 'Manage tournaments and oversee the platform.'}
          {user?.role === 'ORGANIZER' && 'Create and manage your tournaments.'}
          {user?.role === 'PLAYER' && 'Join tournaments and compete with other players.'}
        </p>
      </div>

      {/* Stats Cards */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="card text-center">
            <Trophy className="h-8 w-8 text-blue-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-900">{stats.totalTournamentsPlayed}</div>
            <div className="text-gray-600">Tournaments Played</div>
          </div>
          <div className="card text-center">
            <Calendar className="h-8 w-8 text-green-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-900">{stats.totalMatchesPlayed}</div>
            <div className="text-gray-600">Matches Played</div>
          </div>
          <div className="card text-center">
            <TrendingUp className="h-8 w-8 text-yellow-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-900">{stats.totalWins}</div>
            <div className="text-gray-600">Total Wins</div>
          </div>
          <div className="card text-center">
            <Users className="h-8 w-8 text-purple-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-900">{stats.winRate}%</div>
            <div className="text-gray-600">Win Rate</div>
          </div>
        </div>
      )}

      {/* Recent Tournaments */}
      <div className="card">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Your Tournaments</h3>

        {tournaments.length === 0 ? (
          <div className="text-center py-8">
            <Trophy className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">You haven't joined any tournaments yet.</p>
            <a href="/tournaments" className="text-blue-600 hover:text-blue-700 font-medium">
              Browse available tournaments
            </a>
          </div>
        ) : (
          <div className="space-y-4">
            {tournaments.slice(0, 5).map((tournament) => (
              <div key={tournament.id} className="flex justify-between items-center p-4 border border-gray-200 rounded-lg">
                <div>
                  <h4 className="font-medium text-gray-900">{tournament.name}</h4>
                  <p className="text-sm text-gray-600">{tournament.gameType}</p>
                </div>
                <div className="text-right">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(tournament.status)}`}>
                    {tournament.status}
                  </span>
                  {tournament.position && (
                    <p className="text-sm text-gray-600 mt-1">
                      Position: #{tournament.position}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="space-y-2">
            <button className="w-full text-left p-3 hover:bg-gray-50 rounded-lg transition-colors">
              Join a Tournament
            </button>
            <button className="w-full text-left p-3 hover:bg-gray-50 rounded-lg transition-colors">
              View Leaderboard
            </button>
            <button className="w-full text-left p-3 hover:bg-gray-50 rounded-lg transition-colors">
              Update Profile
            </button>
          </div>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <p className="text-sm text-gray-600">Joined "Weekly LoL Championship"</p>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <p className="text-sm text-gray-600">Completed match in CS:GO Pro League</p>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
              <p className="text-sm text-gray-600">Tournament registration opened</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tournament Creation Form Modal */}
      <TournamentCreationForm
        isOpen={showTournamentForm}
        onClose={handleCloseTournamentForm}
        onSuccess={handleTournamentCreated}
      />
    </div>
  )
}

export default Dashboard
