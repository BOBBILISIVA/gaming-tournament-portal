import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import TournamentCreationForm from '../components/TournamentCreationForm'
import { ArrowLeft, Trophy } from 'lucide-react'

const CreateTournament: React.FC = () => {
  const navigate = useNavigate()
  const [isModalOpen, setIsModalOpen] = useState(true)

  const handleClose = () => {
    navigate('/tournaments')
  }

  const handleSuccess = () => {
    navigate('/tournaments')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate('/tournaments')}
            className="btn-ghost mb-4 flex items-center space-x-2"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Tournaments</span>
          </button>
          
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
              <Trophy className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">Create Tournament</h1>
              <p className="text-gray-300">Set up a new gaming tournament for your community</p>
            </div>
          </div>
        </div>

        {/* Tournament Creation Form */}
        <div className="max-w-4xl mx-auto">
          <TournamentCreationForm
            isOpen={isModalOpen}
            onClose={handleClose}
            onSuccess={handleSuccess}
          />
        </div>
      </div>
    </div>
  )
}

export default CreateTournament