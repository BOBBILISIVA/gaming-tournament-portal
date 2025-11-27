import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { Trophy, Calendar, Users, TrendingUp, Plus, Settings, Gamepad2, Target, Star, Zap } from 'lucide-react'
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

const DashboardModern: React.FC = () => {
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
        return 'badge-primary'
      case 'COMPLETED':
        return 'badge-success'
      case 'UPCOMING':
        return 'badge-warning'
      default:
        return 'badge-secondary'
    }
  }

  const handleTournamentCreated = () => {
    fetchUserTournaments()
  }

  const handleCloseTournamentForm = () => {
    setShowTournamentForm(false)
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="loading-spinner h-12 w-12"></div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">Dashboard</h1>
          <p className="text-white/80">Welcome back, {user?.username}!</p>
        </div>
        <div className="flex space-x-3">
          <button
            onClick={() => setShowTournamentForm(true)}
            className="btn-primary flex items-center space-x-2 group"
          >
            <Plus className="h-4 w-4" />
            <span>Create Tournament</span>
          </button>
          <button className="btn-secondary flex items-center space-x-2 group">
            <Settings className="h-4 w-4" />
            <span>Settings</span>
          </button>
        </div>
      </div>

      {/* Welcome Section */}
      <div className="card-glass rounded-2xl p-8 animate-fade-in-up">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
            <Trophy className="h-8 w-8 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white mb-1">
              Ready to dominate the leaderboards?
            </h2>
            <p className="text-white/80">
              {user?.role === 'ADMIN' && 'Manage tournaments and oversee the platform.'}
              {user?.role === 'ORGANIZER' && 'Create and manage your tournaments.'}
              {user?.role === 'PLAYER' && 'Join tournaments and compete with other players.'}
            </p>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="stat-card group animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <Trophy className="h-8 w-8 text-white" />
            </div>
            <div className="text-3xl font-bold text-white mb-2">{stats.totalTournamentsPlayed}</div>
            <div className="text-white/80 font-medium">Tournaments Played</div>
          </div>

          <div className="stat-card group animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-green-500 to-teal-500 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <Calendar className="h-8 w-8 text-white" />
            </div>
            <div className="text-3xl font-bold text-white mb-2">{stats.totalMatchesPlayed}</div>
            <div className="text-white/80 font-medium">Matches Played</div>
          </div>

          <div className="stat-card group animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <TrendingUp className="h-8 w-8 text-white" />
            </div>
            <div className="text-3xl font-bold text-white mb-2">{stats.totalWins}</div>
            <div className="text-white/80 font-medium">Total Wins</div>
          </div>

          <div className="stat-card group animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-pink-500 to-red-500 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <Users className="h-8 w-8 text-white" />
            </div>
            <div className="text-3xl font-bold text-white mb-2">{stats.winRate}%</div>
            <div className="text-white/80 font-medium">Win Rate</div>
          </div>
        </div>
      )}

      {/* Recent Tournaments */}
      <div className="card-glass rounded-2xl p-8 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-white">Your Tournaments</h3>
          <span className="badge-secondary">{tournaments.length} Active</span>
        </div>

        {tournaments.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-gray-500/20 to-gray-600/20 flex items-center justify-center">
              <Trophy className="h-10 w-10 text-white/60" />
            </div>
            <p className="text-white/80 text-lg mb-4">You haven't joined any tournaments yet.</p>
            <a href="/tournaments" className="btn-primary inline-flex items-center space-x-2">
              <span>Browse Tournaments</span>
              <Plus className="h-4 w-4" />
            </a>
          </div>
        ) : (
          <div className="space-y-4">
            {tournaments.slice(0, 5).map((tournament, index) => (
              <div key={tournament.id} className="tournament-card group animate-fade-in-up" style={{ animationDelay: `${0.6 + index * 0.1}s` }}>
                <div className="flex justify-between items-start">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-600/20 flex items-center justify-center">
                      <Gamepad2 className="h-6 w-6 text-white/80" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white group-hover:text-blue-200 transition-colors">{tournament.name}</h4>
                      <p className="text-white/60 text-sm">{tournament.gameType}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`badge-primary ${getStatusColor(tournament.status)} mb-2`}>
                      {tournament.status}
                    </span>
                    {tournament.position && (
                      <p className="text-white/60 text-sm">
                        Position: #{tournament.position}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quick Actions & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="card-glass rounded-2xl p-8 animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
          <h3 className="text-xl font-bold text-white mb-6">Quick Actions</h3>
          <div className="space-y-3">
            <button className="w-full text-left p-4 hover:bg-white/10 rounded-xl transition-all duration-200 group">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-600/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Target className="h-5 w-5 text-white/80" />
                </div>
                <span className="text-white font-medium">Join a Tournament</span>
              </div>
            </button>
            <button className="w-full text-left p-4 hover:bg-white/10 rounded-xl transition-all duration-200 group">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-yellow-400/20 to-orange-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Star className="h-5 w-5 text-white/80" />
                </div>
                <span className="text-white font-medium">View Leaderboard</span>
              </div>
            </button>
            <button className="w-full text-left p-4 hover:bg-white/10 rounded-xl transition-all duration-200 group">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500/20 to-teal-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Settings className="h-5 w-5 text-white/80" />
                </div>
                <span className="text-white font-medium">Update Profile</span>
              </div>
            </button>
          </div>
        </div>

        <div className="card-glass rounded-2xl p-8 animate-fade-in-up" style={{ animationDelay: '0.9s' }}>
          <h3 className="text-xl font-bold text-white mb-6">Recent Activity</h3>
          <div className="space-y-4">
            <div className="flex items-center space-x-3 p-3 rounded-xl bg-white/5">
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
              <p className="text-white/80">Joined "Weekly LoL Championship"</p>
            </div>
            <div className="flex items-center space-x-3 p-3 rounded-xl bg-white/5">
              <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse"></div>
              <p className="text-white/80">Completed match in CS:GO Pro League</p>
            </div>
            <div className="flex items-center space-x-3 p-3 rounded-xl bg-white/5">
              <div className="w-3 h-3 bg-yellow-400 rounded-full animate-pulse"></div>
              <p className="text-white/80">Tournament registration opened</p>
            </div>
            <div className="flex items-center space-x-3 p-3 rounded-xl bg-white/5">
              <div className="w-3 h-3 bg-purple-400 rounded-full animate-pulse"></div>
              <p className="text-white/80">New achievement unlocked!</p>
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

export default DashboardModern
