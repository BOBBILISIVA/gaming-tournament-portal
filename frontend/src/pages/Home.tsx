import React from 'react'
import { Link } from 'react-router-dom'
import { Trophy, Users, Calendar, Star, ArrowRight, Gamepad2, Zap, Target, Crown } from 'lucide-react'

const Home: React.FC = () => {
  const featuredTournaments = [
    {
      id: 1,
      name: 'Weekly LoL Championship',
      game: 'League of Legends',
      participants: 12,
      maxParticipants: 16,
      prize: '$500',
      status: 'Registration Open',
      date: '2024-01-15'
    },
    {
      id: 2,
      name: 'CS:GO Pro League',
      game: 'Counter-Strike',
      participants: 8,
      maxParticipants: 8,
      prize: '$1,000',
      status: 'In Progress',
      date: '2024-01-20'
    },
    {
      id: 3,
      name: 'Valorant Champions',
      game: 'Valorant',
      participants: 0,
      maxParticipants: 16,
      prize: '$750',
      status: 'Upcoming',
      date: '2024-01-25'
    }
  ]

  const stats = [
    { label: 'Active Tournaments', value: '24', icon: Trophy, color: 'from-yellow-400 to-orange-500' },
    { label: 'Total Players', value: '1,247', icon: Users, color: 'from-blue-500 to-purple-500' },
    { label: 'Matches Played', value: '5,892', icon: Calendar, color: 'from-green-500 to-teal-500' },
    { label: 'Prize Pool', value: '$25,000+', icon: Star, color: 'from-pink-500 to-red-500' }
  ]

  const features = [
    {
      icon: Gamepad2,
      title: 'Multiple Games',
      description: 'Support for all major esports titles including LoL, CS:GO, Valorant, and more.',
      color: 'from-blue-500 to-purple-600'
    },
    {
      icon: Zap,
      title: 'Real-time Updates',
      description: 'Live match updates, instant notifications, and real-time leaderboard changes.',
      color: 'from-yellow-400 to-orange-500'
    },
    {
      icon: Target,
      title: 'Fair Play',
      description: 'Advanced anti-cheat systems and fair matchmaking for competitive integrity.',
      color: 'from-green-500 to-teal-500'
    },
    {
      icon: Crown,
      title: 'Rewards & Recognition',
      description: 'Earn points, badges, and exclusive rewards as you climb the competitive ladder.',
      color: 'from-pink-500 to-red-500'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      <div className="container mx-auto px-4 py-8 space-y-16">
      {/* Hero Section */}
      <section className="relative text-center py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/90 via-purple-600/90 to-pink-600/90 backdrop-blur-sm"></div>
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}
        ></div>

        <div className="relative z-10">
          <div className="animate-fade-in-up">
            <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-blue-100 to-purple-200 bg-clip-text text-transparent">
              Tournament Portal
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-white/90 leading-relaxed">
              The ultimate platform for competitive gaming. Join tournaments, compete with players worldwide,
              and climb the leaderboards to become a champion.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link to="/tournaments" className="btn-primary group">
                <span>View Tournaments</span>
                <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/register" className="btn-secondary">
                Join Now
              </Link>
            </div>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-10 animate-bounce delay-1000">
          <Trophy className="h-8 w-8 text-yellow-400/60" />
        </div>
        <div className="absolute top-32 right-16 animate-bounce delay-2000">
          <Star className="h-6 w-6 text-pink-400/60" />
        </div>
        <div className="absolute bottom-20 left-20 animate-pulse">
          <Zap className="h-10 w-10 text-blue-400/40" />
        </div>
      </section>

      {/* Stats Section */}
      <section className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card group animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
            <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
              <stat.icon className="h-8 w-8 text-white" />
            </div>
            <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
            <div className="text-white/80 font-medium">{stat.label}</div>
          </div>
        ))}
      </section>

      {/* Featured Tournaments */}
      <section>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold text-white">Featured Tournaments</h2>
          <Link to="/tournaments" className="flex items-center text-blue-300 hover:text-blue-200">
            View All <ArrowRight className="h-4 w-4 ml-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredTournaments.map((tournament) => (
            <div key={tournament.id} className="card-glass hover:shadow-lg transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-semibold text-white">{tournament.name}</h3>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  tournament.status === 'Registration Open' ? 'bg-green-100 text-green-800' :
                  tournament.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                  'bg-gray-100 text-gray-800'
                }`}>
                  {tournament.status}
                </span>
              </div>

              <p className="text-gray-300 mb-4">{tournament.game}</p>

              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-300">Participants:</span>
                  <span className="font-medium text-white">{tournament.participants}/{tournament.maxParticipants}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-300">Prize Pool:</span>
                  <span className="font-medium text-green-400">{tournament.prize}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-300">Date:</span>
                  <span className="font-medium text-white">{tournament.date}</span>
                </div>
              </div>

              <Link
                to="/tournaments"
                className="w-full btn-primary block text-center"
              >
                {tournament.status === 'Registration Open' ? 'Join Tournament' : 'View Details'}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white/10 backdrop-blur-sm rounded-lg p-8">
        <h2 className="text-3xl font-bold text-center text-white mb-8">Why Choose Tournament Portal?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <Trophy className="h-12 w-12 text-blue-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2 text-white">Competitive Gaming</h3>
            <p className="text-gray-300">
              Join competitive tournaments across multiple games and prove your skills against players worldwide.
            </p>
          </div>
          <div className="text-center">
            <Users className="h-12 w-12 text-blue-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2 text-white">Community Driven</h3>
            <p className="text-gray-300">
              Connect with fellow gamers, form teams, and build lasting friendships in our vibrant community.
            </p>
          </div>
          <div className="text-center">
            <Star className="h-12 w-12 text-blue-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2 text-white">Fair Play</h3>
            <p className="text-gray-300">
              Our advanced anti-cheat systems and fair matchmaking ensure every player has an equal opportunity to win.
            </p>
          </div>
        </div>
      </section>
    </div>
    </div>
  )
}

export default Home
