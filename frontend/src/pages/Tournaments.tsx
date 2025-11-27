import React, { useState, useEffect } from 'react'
import { Calendar, Users, Trophy, Clock, Filter, Settings } from 'lucide-react'
import toast from 'react-hot-toast'
import MatchCreationForm from '../components/MatchCreationForm'
import apiClient from '../utils/api'
import { useAuth } from '../context/AuthContext'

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

const Tournaments: React.FC = () => {
  const { user } = useAuth()
  const [tournaments, setTournaments] = useState<Tournament[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<string>('all')
  const [showMatchForm, setShowMatchForm] = useState(false)
  const [selectedTournamentId, setSelectedTournamentId] = useState<number | null>(null)
  const [registeredTournaments, setRegisteredTournaments] = useState<Tournament[]>([])
  const [participantStatus, setParticipantStatus] = useState<{[key: number]: boolean}>({})
  const [activeTab, setActiveTab] = useState<'all' | 'registered'>('all')

  useEffect(() => {
    fetchTournaments()
    fetchRegisteredTournaments()
  }, [])

  const fetchTournaments = async () => {
    try {
      const response = await apiClient.get<Tournament[]>('/tournaments')
      setTournaments(response)
      
      // Check participant status for each tournament
      const statusChecks = response.map(async (tournament) => {
        if (user && user.id) {
          // Use participantIds from tournament object if available
          if (tournament.participantIds && Array.isArray(tournament.participantIds)) {
            return { id: tournament.id, isParticipant: tournament.participantIds.includes(user.id) }
          }
          
          // Fallback to API call if participantIds not available
          try {
            const statusResponse = await apiClient.get<{isParticipant: boolean}>(`/tournaments/${tournament.id}/is-participant`)
            return { id: tournament.id, isParticipant: statusResponse.isParticipant }
          } catch (error) {
            return { id: tournament.id, isParticipant: false }
          }
        } else {
          return { id: tournament.id, isParticipant: false }
        }
      })
      
      const statuses = await Promise.all(statusChecks)
      const statusMap = statuses.reduce((acc, status) => {
        acc[status.id] = status.isParticipant
        return acc
      }, {} as {[key: number]: boolean})
      
      setParticipantStatus(statusMap)
    } catch (error) {
      console.error('Failed to fetch tournaments:', error)
      toast.error('Failed to fetch tournaments')
    } finally {
      setLoading(false)
    }
  }

  const fetchRegisteredTournaments = async () => {
    try {
      const response = await apiClient.get<Tournament[]>('/tournaments/my-tournaments')
      setRegisteredTournaments(response)
    } catch (error) {
      console.error('Failed to fetch registered tournaments:', error)
    }
  }

  const filteredTournaments = tournaments.filter(tournament => {
    if (filter === 'all') return true
    return tournament.status === filter
  })

  const displayTournaments = activeTab === 'all' ? filteredTournaments : registeredTournaments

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
      case 'DRAFT':
        return 'bg-yellow-100 text-yellow-800'
      case 'REGISTRATION_CLOSED':
        return 'bg-orange-100 text-orange-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getGameTypeDisplay = (gameType: string) => {
    return gameType.replace(/_/g, ' ').toLowerCase().replace(/\b\w/g, l => l.toUpperCase())
  }

  const handleCreateMatch = (tournamentId: number) => {
    setSelectedTournamentId(tournamentId)
    setShowMatchForm(true)
  }

  const handleCloseMatchForm = () => {
    setShowMatchForm(false)
    setSelectedTournamentId(null)
  }

  const handleMatchCreated = () => {
    // Refresh tournaments to show updated match counts
    fetchTournaments()
  }

  const handleJoinTournament = async (tournamentId: number) => {
    try {
      await apiClient.post(`/tournaments/${tournamentId}/join`)
      toast.success('Successfully joined tournament!')
      
      // Update participant status
      setParticipantStatus(prev => ({
        ...prev,
        [tournamentId]: true
      }))
      
      fetchTournaments() // Refresh to show updated participant count
      fetchRegisteredTournaments() // Refresh registered tournaments
    } catch (error) {
      console.error('Failed to join tournament:', error)
      toast.error('Failed to join tournament')
    }
  }

  const handleLeaveTournament = async (tournamentId: number) => {
    try {
      await apiClient.post(`/tournaments/${tournamentId}/leave`)
      toast.success('Successfully left tournament!')
      
      // Update participant status
      setParticipantStatus(prev => ({
        ...prev,
        [tournamentId]: false
      }))
      
      fetchTournaments() // Refresh to show updated participant count
      fetchRegisteredTournaments() // Refresh registered tournaments
    } catch (error) {
      console.error('Failed to leave tournament:', error)
      toast.error('Failed to leave tournament')
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      <div className="container mx-auto px-4 py-8 space-y-6">
        {/* Header with Tabs */}
        <div className="flex justify-between items-center">
          <div className="flex space-x-1">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                activeTab === 'all'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white/10 text-gray-300 hover:bg-white/20'
              }`}
            >
              All Tournaments
            </button>
            <button
              onClick={() => setActiveTab('registered')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                activeTab === 'registered'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white/10 text-gray-300 hover:bg-white/20'
              }`}
            >
              My Tournaments ({registeredTournaments.length})
            </button>
          </div>
          
          {activeTab === 'all' && (
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-gray-300" />
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="px-3 py-2 bg-white/10 border border-white/20 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-blue-500 backdrop-blur-sm"
              >
                <option value="all">All Tournaments</option>
                <option value="REGISTRATION_OPEN">Registration Open</option>
                <option value="IN_PROGRESS">In Progress</option>
                <option value="COMPLETED">Completed</option>
                <option value="UPCOMING">Upcoming</option>
              </select>
            </div>
          )}
        </div>

      {filteredTournaments.length === 0 ? (
        <div className="text-center py-12">
          <Trophy className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-medium text-gray-900 mb-2">No tournaments found</h3>
          <p className="text-gray-600">Check back later for new tournaments!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTournaments.map((tournament) => (
            <div key={tournament.id} className="card hover:shadow-lg transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-semibold text-gray-900">{tournament.name}</h3>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(tournament.status)}`}>
                  {tournament.status.replace('_', ' ')}
                </span>
              </div>

              <p className="text-gray-600 mb-4 line-clamp-2">{tournament.description}</p>

              <div className="space-y-2 mb-4">
                <div className="flex items-center text-sm text-gray-600">
                  <Trophy className="h-4 w-4 mr-2" />
                  <span>{getGameTypeDisplay(tournament.gameType)}</span>
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Users className="h-4 w-4 mr-2" />
                  <span>{tournament.currentParticipants}/{tournament.maxParticipants} players</span>
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Calendar className="h-4 w-4 mr-2" />
                  <span>{new Date(tournament.startDate).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Clock className="h-4 w-4 mr-2" />
                  <span>Registration ends: {new Date(tournament.registrationDeadline).toLocaleDateString()}</span>
                </div>
              </div>

              <div className="flex justify-between items-center mb-4">
                <div>
                  <p className="text-sm text-gray-600">Entry Fee</p>
                  <p className="text-lg font-semibold">${tournament.entryFee}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600">Prize Pool</p>
                  <p className="text-lg font-semibold text-green-600">${tournament.prizePool}</p>
                </div>
              </div>

              <div className="space-y-2">
                {/* Registration Button */}
                {participantStatus[tournament.id] ? (
                  <div className="flex space-x-2">
                    <button
                      disabled
                      className="flex-1 py-2 px-4 bg-green-100 text-green-800 rounded-lg font-medium cursor-not-allowed"
                    >
                      ✓ Registered
                    </button>
                    <button
                      onClick={() => handleLeaveTournament(tournament.id)}
                      className="flex-1 py-2 px-4 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-colors"
                    >
                      Leave
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => handleJoinTournament(tournament.id)}
                    className={`w-full py-2 px-4 rounded-lg font-medium transition-colors ${
                      tournament.status === 'REGISTRATION_OPEN'
                        ? 'bg-blue-600 hover:bg-blue-700 text-white'
                        : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                    }`}
                    disabled={tournament.status !== 'REGISTRATION_OPEN'}
                  >
                    {tournament.status === 'REGISTRATION_OPEN' ? 'Register' : 'Registration Closed'}
                  </button>
                )}

                {/* Manage Matches Button - Only show for tournament organizers, not participants */}
                {!participantStatus[tournament.id] && 
                 (tournament.status === 'IN_PROGRESS' || tournament.status === 'REGISTRATION_OPEN') && 
                 user && tournament.createdBy === user.id && (
                  <button
                    onClick={() => handleCreateMatch(tournament.id)}
                    className="w-full py-2 px-4 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium transition-colors"
                  >
                    Manage Matches
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Match Creation Form Modal */}
      {selectedTournamentId && (
        <MatchCreationForm
          isOpen={showMatchForm}
          onClose={handleCloseMatchForm}
          onSuccess={handleMatchCreated}
          tournamentId={selectedTournamentId}
        />
      )}
    </div>
    </div>
  )
}

export default Tournaments
