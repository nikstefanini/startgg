'use client'

import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import Navbar from '@/components/layout/Navbar'
import { 
  UserIcon, 
  TrophyIcon, 
  CalendarIcon, 
  ChartBarIcon,
  PencilIcon,
  CogIcon
} from '@heroicons/react/24/outline'

interface UserStats {
  tournamentsJoined: number
  tournamentsWon: number
  totalMatches: number
  winRate: number
}

export default function ProfilePage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [stats, setStats] = useState<UserStats>({
    tournamentsJoined: 0,
    tournamentsWon: 0,
    totalMatches: 0,
    winRate: 0
  })
  const [isEditing, setIsEditing] = useState(false)

  useEffect(() => {
    if (status === 'loading') return
    if (!session) {
      router.push('/auth/signin')
      return
    }

    // Simulamos estadísticas del usuario
    setStats({
      tournamentsJoined: 12,
      tournamentsWon: 3,
      totalMatches: 45,
      winRate: 67.8
    })
  }, [session, status, router])

  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </div>
    )
  }

  if (!session) {
    return null
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Header */}
        <div className="bg-white rounded-lg shadow-sm border p-6 mb-8">
          <div className="flex items-start justify-between">
            <div className="flex items-center space-x-6">
              <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center">
                {session.user?.image ? (
                  <img
                    src={session.user.image}
                    alt="Profile"
                    className="w-24 h-24 rounded-full object-cover"
                  />
                ) : (
                  <UserIcon className="w-12 h-12 text-gray-400" />
                )}
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  {session.user?.name || 'Usuario'}
                </h1>
                <p className="text-gray-600">{session.user?.email}</p>
                <div className="flex items-center space-x-4 mt-2">
                  <span className="text-sm text-gray-500">
                    <CalendarIcon className="w-4 h-4 inline mr-1" />
                    Joined December 2023
                  </span>
                  <span className="text-sm text-gray-500">
                    <TrophyIcon className="w-4 h-4 inline mr-1" />
                    {stats.tournamentsWon} Tournament Wins
                  </span>
                </div>
              </div>
            </div>
            <div className="flex space-x-2">
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="flex items-center px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50"
              >
                <PencilIcon className="w-4 h-4 mr-2" />
                Edit Profile
              </button>
              <button className="flex items-center px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50">
                <CogIcon className="w-4 h-4 mr-2" />
                Settings
              </button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <TrophyIcon className="w-6 h-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Tournaments</p>
                <p className="text-2xl font-bold text-gray-900">{stats.tournamentsJoined}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <TrophyIcon className="w-6 h-6 text-yellow-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Wins</p>
                <p className="text-2xl font-bold text-gray-900">{stats.tournamentsWon}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <ChartBarIcon className="w-6 h-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Matches</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalMatches}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <ChartBarIcon className="w-6 h-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Win Rate</p>
                <p className="text-2xl font-bold text-gray-900">{stats.winRate}%</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Tournaments */}
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Tournaments</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <h3 className="font-medium text-gray-900">Summer Fighting Championship</h3>
                  <p className="text-sm text-gray-600">Street Fighter 6 • July 15, 2024</p>
                </div>
                <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs font-medium rounded-full">
                  1st Place
                </span>
              </div>
              
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <h3 className="font-medium text-gray-900">Rocket League Pro Series</h3>
                  <p className="text-sm text-gray-600">Rocket League • June 20, 2024</p>
                </div>
                <span className="px-2 py-1 bg-gray-100 text-gray-800 text-xs font-medium rounded-full">
                  8th Place
                </span>
              </div>
              
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <h3 className="font-medium text-gray-900">Local Smash Tournament</h3>
                  <p className="text-sm text-gray-600">Super Smash Bros • June 10, 2024</p>
                </div>
                <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                  3rd Place
                </span>
              </div>
            </div>
          </div>

          {/* Favorite Games */}
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Favorite Games</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                    <span className="text-red-600 font-bold text-sm">SF</span>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">Street Fighter 6</h3>
                    <p className="text-sm text-gray-600">15 tournaments</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium text-gray-900">72% Win Rate</p>
                  <p className="text-sm text-gray-600">Main: Ryu</p>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <span className="text-blue-600 font-bold text-sm">RL</span>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">Rocket League</h3>
                    <p className="text-sm text-gray-600">8 tournaments</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium text-gray-900">65% Win Rate</p>
                  <p className="text-sm text-gray-600">Rank: Diamond</p>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                    <span className="text-yellow-600 font-bold text-sm">SB</span>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">Super Smash Bros</h3>
                    <p className="text-sm text-gray-600">5 tournaments</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium text-gray-900">58% Win Rate</p>
                  <p className="text-sm text-gray-600">Main: Mario</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}