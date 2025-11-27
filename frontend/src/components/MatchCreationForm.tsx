import React, { useState, useEffect } from 'react'
import { X, Calendar, Users, Trophy, Clock } from 'lucide-react'
import toast from 'react-hot-toast'

interface User {
  id: number
  username: string
  email: string
}

interface Tournament {
  id: number
  name: string
  participants: User[]
}

interface MatchCreationFormProps {
  isOpen: boolean
  onClose: () => void
  onSuccess: () => void
  tournamentId: number
}

const MatchCreationForm: React.FC<MatchCreationFormProps> = ({
  isOpen,
  onClose,
  onSuccess,
  tournamentId
}) => {
  const [tournament, setTournament] = useState<Tournament | null>(null)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    player1Id: '',
    player2Id: '',
    scheduledTime: '',
    roundNumber: 1
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    if (isOpen && tournamentId) {
      fetchTournamentDetails()
    }
  }, [isOpen, tournamentId])

  const fetchTournamentDetails = async () => {
    try {
      const response = await fetch(`/api/tournaments/${tournamentId}`)
      if (response.ok) {
        const data = await response.json()
        setTournament(data)
      } else {
        toast.error('Failed to fetch tournament details')
        onClose()
      }
    } catch (error) {
      toast.error('Network error')
      onClose()
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.player1Id) {
      newErrors.player1Id = 'Player 1 is required'
    }

    if (!formData.player2Id) {
      newErrors.player2Id = 'Player 2 is required'
    }

    if (formData.player1Id && formData.player2Id && formData.player1Id === formData.player2Id) {
      newErrors.player2Id = 'Player 2 must be different from Player 1'
    }

    if (!formData.scheduledTime) {
      newErrors.scheduledTime = 'Scheduled time is required'
    } else {
      const scheduledDate = new Date(formData.scheduledTime)
      if (scheduledDate <= new Date()) {
        newErrors.scheduledTime = 'Scheduled time must be in the future'
      }
    }

    if (!formData.roundNumber || formData.roundNumber < 1) {
      newErrors.roundNumber = 'Round number must be at least 1'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setLoading(true)

    try {
      const matchData = {
        tournament: { id: tournamentId },
        player1: { id: parseInt(formData.player1Id) },
        player2: { id: parseInt(formData.player2Id) },
        scheduledTime: new Date(formData.scheduledTime).toISOString(),
        roundNumber: formData.roundNumber,
        status: 'SCHEDULED'
      }

      const response = await fetch('/api/matches', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify(matchData)
      })

      if (response.ok) {
        toast.success('Match created successfully!')
        onSuccess()
        onClose()
        // Reset form
        setFormData({
          player1Id: '',
          player2Id: '',
          scheduledTime: '',
          roundNumber: 1
        })
      } else {
        const errorData = await response.json()
        toast.error(errorData.message || 'Failed to create match')
      }
    } catch (error) {
      toast.error('Network error occurred')
    } finally {
      setLoading(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Create Match</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {tournament && (
          <div className="mb-4 p-3 bg-blue-50 rounded-lg">
            <h3 className="font-medium text-blue-900">{tournament.name}</h3>
            <p className="text-sm text-blue-700">
              {tournament.participants.length} participants available
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Player 1 *
            </label>
            <select
              name="player1Id"
              value={formData.player1Id}
              onChange={handleInputChange}
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.player1Id ? 'border-red-500' : 'border-gray-300'
              }`}
            >
              <option value="">Select Player 1</option>
              {tournament?.participants.map((player) => (
                <option key={player.id} value={player.id}>
                  {player.username}
                </option>
              ))}
            </select>
            {errors.player1Id && (
              <p className="text-red-500 text-sm mt-1">{errors.player1Id}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Player 2 *
            </label>
            <select
              name="player2Id"
              value={formData.player2Id}
              onChange={handleInputChange}
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.player2Id ? 'border-red-500' : 'border-gray-300'
              }`}
            >
              <option value="">Select Player 2</option>
              {tournament?.participants.map((player) => (
                <option key={player.id} value={player.id}>
                  {player.username}
                </option>
              ))}
            </select>
            {errors.player2Id && (
              <p className="text-red-500 text-sm mt-1">{errors.player2Id}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Scheduled Time *
            </label>
            <input
              type="datetime-local"
              name="scheduledTime"
              value={formData.scheduledTime}
              onChange={handleInputChange}
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.scheduledTime ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.scheduledTime && (
              <p className="text-red-500 text-sm mt-1">{errors.scheduledTime}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Round Number
            </label>
            <input
              type="number"
              name="roundNumber"
              value={formData.roundNumber}
              onChange={handleInputChange}
              min="1"
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.roundNumber ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.roundNumber && (
              <p className="text-red-500 text-sm mt-1">{errors.roundNumber}</p>
            )}
          </div>

          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? 'Creating...' : 'Create Match'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default MatchCreationForm
