import React, { useState } from 'react'
import { X, Calendar, Users, DollarSign, Trophy } from 'lucide-react'
import toast from 'react-hot-toast'
import apiClient from '../utils/api'

interface TournamentCreationFormProps {
  isOpen: boolean
  onClose: () => void
  onSuccess: () => void
}

interface TournamentFormData {
  name: string
  description: string
  gameType: string
  maxParticipants: number
  entryFee: number
  prizePool: number
  startDate: string
  endDate: string
  registrationDeadline: string
}

const TournamentCreationForm: React.FC<TournamentCreationFormProps> = ({
  isOpen,
  onClose,
  onSuccess
}) => {
  const [formData, setFormData] = useState<TournamentFormData>({
    name: '',
    description: '',
    gameType: 'LEAGUE_OF_LEGENDS',
    maxParticipants: 8,
    entryFee: 0,
    prizePool: 100,
    startDate: '',
    endDate: '',
    registrationDeadline: ''
  })
  const [loading, setLoading] = useState(false)

  // Get current date in datetime-local format for minimum validation
  const getCurrentDateTime = () => {
    const now = new Date()
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset())
    return now.toISOString().slice(0, 16)
  }

  const gameTypes = [
    { value: 'LEAGUE_OF_LEGENDS', label: 'League of Legends' },
    { value: 'COUNTER_STRIKE', label: 'Counter-Strike' },
    { value: 'VALORANT', label: 'Valorant' },
    { value: 'DOTA_2', label: 'Dota 2' },
    { value: 'OVERWATCH', label: 'Overwatch' },
    { value: 'ROCKET_LEAGUE', label: 'Rocket League' }
  ]

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: name === 'maxParticipants' || name === 'entryFee' || name === 'prizePool'
        ? parseFloat(value) || 0
        : value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      // Get current user from localStorage or auth context
      const user = JSON.parse(localStorage.getItem('user') || '{}')

      const tournamentData = {
        name: formData.name,
        description: formData.description,
        gameType: formData.gameType,
        maxParticipants: formData.maxParticipants,
        entryFee: formData.entryFee,
        prizePool: formData.prizePool,
        startDate: formData.startDate ? new Date(formData.startDate).toISOString() : null,
        endDate: formData.endDate ? new Date(formData.endDate).toISOString() : null,
        registrationDeadline: formData.registrationDeadline ? new Date(formData.registrationDeadline).toISOString() : null,
        status: 'REGISTRATION_OPEN',
        currentParticipants: 0
        // Removed createdBy - backend will set organizer from authenticated user
      }

      console.log('Sending tournament data:', tournamentData) // Debug log

      // Use apiClient which includes JWT token in headers
      await apiClient.post('/tournaments', tournamentData)

      toast.success('Tournament created successfully!')
      onSuccess()
      onClose()
      // Reset form
      setFormData({
        name: '',
        description: '',
        gameType: 'LEAGUE_OF_LEGENDS',
        maxParticipants: 8,
        entryFee: 0,
        prizePool: 100,
        startDate: '',
        endDate: '',
        registrationDeadline: ''
      })
    } catch (error: any) {
      console.error('Tournament creation error:', error)
      toast.error(error.message || 'Failed to create tournament')
    } finally {
      setLoading(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Create New Tournament</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Tournament Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tournament Name *
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter tournament name"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description *
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              required
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Describe your tournament"
            />
          </div>

          {/* Game Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Game Type *
            </label>
            <select
              name="gameType"
              value={formData.gameType}
              onChange={handleInputChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {gameTypes.map(game => (
                <option key={game.value} value={game.value}>
                  {game.label}
                </option>
              ))}
            </select>
          </div>

          {/* Max Participants */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Users className="h-4 w-4 inline mr-1" />
              Maximum Participants *
            </label>
            <input
              type="number"
              name="maxParticipants"
              value={formData.maxParticipants}
              onChange={handleInputChange}
              required
              min="2"
              max="128"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Entry Fee */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <DollarSign className="h-4 w-4 inline mr-1" />
              Entry Fee ($)
            </label>
            <input
              type="number"
              name="entryFee"
              value={formData.entryFee}
              onChange={handleInputChange}
              min="0"
              step="0.01"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Prize Pool */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Trophy className="h-4 w-4 inline mr-1" />
              Prize Pool ($)
            </label>
            <input
              type="number"
              name="prizePool"
              value={formData.prizePool}
              onChange={handleInputChange}
              min="0"
              step="0.01"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Start Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Calendar className="h-4 w-4 inline mr-1" />
              Start Date *
            </label>
            <input
              type="datetime-local"
              name="startDate"
              value={formData.startDate}
              onChange={handleInputChange}
              min={getCurrentDateTime()}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* End Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Calendar className="h-4 w-4 inline mr-1" />
              End Date *
            </label>
            <input
              type="datetime-local"
              name="endDate"
              value={formData.endDate}
              onChange={handleInputChange}
              min={formData.startDate || getCurrentDateTime()}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Registration Deadline */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Calendar className="h-4 w-4 inline mr-1" />
              Registration Deadline *
            </label>
            <input
              type="datetime-local"
              name="registrationDeadline"
              value={formData.registrationDeadline}
              onChange={handleInputChange}
              min={getCurrentDateTime()}
              max={formData.startDate}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Submit Buttons */}
          <div className="flex justify-end space-x-4 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Creating...' : 'Create Tournament'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default TournamentCreationForm
