import React, { useState, useEffect } from 'react'
import { Trophy, Medal, Award, Crown } from 'lucide-react'
import toast from 'react-hot-toast'

interface LeaderboardEntry {
  id: number
  username: string
  totalScore: number
  tournamentsWon: number
  matchesPlayed: number
  winRate: number
  rank: number
}

const Leaderboard: React.FC = () => {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([])
  const [loading, setLoading] = useState(true)
  const [timeFilter, setTimeFilter] = useState<'all' | 'month' | 'week'>('all')

  useEffect(() => {
    fetchLeaderboard()
  }, [timeFilter])

  const fetchLeaderboard = async () => {
    try {
      const response = await fetch(`/api/leaderboard?period=${timeFilter}`)
      if (response.ok) {
        const data = await response.json()
        setLeaderboard(data)
      } else {
        toast.error('Failed to fetch leaderboard')
      }
    } catch (error) {
      toast.error('Network error')
    } finally {
      setLoading(false)
    }
  }

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="h-6 w-6 text-yellow-500" />
      case 2:
        return <Medal className="h-6 w-6 text-gray-400" />
      case 3:
        return <Award className="h-6 w-6 text-amber-600" />
      default:
        return <span className="text-lg font-bold text-gray-600">#{rank}</span>
    }
  }

  const getRankBgColor = (rank: number) => {
    switch (rank) {
      case 1:
        return 'bg-gradient-to-r from-yellow-50 to-yellow-100 border-yellow-200'
      case 2:
        return 'bg-gradient-to-r from-gray-50 to-gray-100 border-gray-200'
      case 3:
        return 'bg-gradient-to-r from-amber-50 to-amber-100 border-amber-200'
      default:
        return 'bg-white border-gray-200'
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
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Leaderboard</h1>
        <div className="flex items-center space-x-2">
          <select
            value={timeFilter}
            onChange={(e) => setTimeFilter(e.target.value as 'all' | 'month' | 'week')}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Time</option>
            <option value="month">This Month</option>
            <option value="week">This Week</option>
          </select>
        </div>
      </div>

      {/* Top 3 Podium */}
      {leaderboard.length >= 3 && (
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg p-6">
          <h2 className="text-xl font-bold mb-4 text-center">Top Champions</h2>
          <div className="grid grid-cols-3 gap-4">
            {/* 2nd Place */}
            <div className="text-center order-1">
              <div className="bg-white bg-opacity-20 rounded-lg p-4">
                <Medal className="h-8 w-8 mx-auto mb-2 text-gray-300" />
                <div className="text-2xl font-bold">#{leaderboard[1]?.rank}</div>
                <div className="font-medium">{leaderboard[1]?.username}</div>
                <div className="text-sm text-blue-100">{leaderboard[1]?.totalScore} pts</div>
              </div>
            </div>

            {/* 1st Place */}
            <div className="text-center order-2">
              <div className="bg-white bg-opacity-30 rounded-lg p-6">
                <Crown className="h-12 w-12 mx-auto mb-2 text-yellow-400" />
                <div className="text-3xl font-bold">#{leaderboard[0]?.rank}</div>
                <div className="font-medium text-lg">{leaderboard[0]?.username}</div>
                <div className="text-sm text-blue-100">{leaderboard[0]?.totalScore} pts</div>
              </div>
            </div>

            {/* 3rd Place */}
            <div className="text-center order-3">
              <div className="bg-white bg-opacity-20 rounded-lg p-4">
                <Award className="h-8 w-8 mx-auto mb-2 text-amber-400" />
                <div className="text-2xl font-bold">#{leaderboard[2]?.rank}</div>
                <div className="font-medium">{leaderboard[2]?.username}</div>
                <div className="text-sm text-blue-100">{leaderboard[2]?.totalScore} pts</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Full Leaderboard */}
      <div className="card">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Full Rankings</h3>

        {leaderboard.length === 0 ? (
          <div className="text-center py-8">
            <Trophy className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">No players found in the leaderboard.</p>
          </div>
        ) : (
          <div className="space-y-2">
            {leaderboard.map((player) => (
              <div
                key={player.id}
                className={`flex items-center justify-between p-4 rounded-lg border transition-colors hover:shadow-md ${getRankBgColor(player.rank)}`}
              >
                <div className="flex items-center space-x-4">
                  <div className="flex items-center justify-center w-10 h-10">
                    {getRankIcon(player.rank)}
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">{player.username}</div>
                    <div className="text-sm text-gray-600">
                      {player.tournamentsWon} tournaments won • {player.matchesPlayed} matches
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-lg font-bold text-gray-900">{player.totalScore}</div>
                  <div className="text-sm text-gray-600">{player.winRate}% win rate</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card text-center">
          <Trophy className="h-8 w-8 text-blue-600 mx-auto mb-2" />
          <div className="text-2xl font-bold text-gray-900">{leaderboard.length}</div>
          <div className="text-gray-600">Total Players</div>
        </div>
        <div className="card text-center">
          <Medal className="h-8 w-8 text-green-600 mx-auto mb-2" />
          <div className="text-2xl font-bold text-gray-900">
            {leaderboard.length > 0 ? Math.max(...leaderboard.map(p => p.totalScore)) : 0}
          </div>
          <div className="text-gray-600">Highest Score</div>
        </div>
        <div className="card text-center">
          <Award className="h-8 w-8 text-purple-600 mx-auto mb-2" />
          <div className="text-2xl font-bold text-gray-900">
            {leaderboard.length > 0 ? Math.max(...leaderboard.map(p => p.tournamentsWon)) : 0}
          </div>
          <div className="text-gray-600">Most Tournaments Won</div>
        </div>
      </div>
    </div>
  )
}

export default Leaderboard
