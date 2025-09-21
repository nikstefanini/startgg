'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useParams } from 'next/navigation'
import Navbar from '@/components/layout/Navbar'
import { 
  TrophyIcon, 
  CalendarIcon, 
  MapPinIcon, 
  UsersIcon,
  CurrencyDollarIcon,
  InformationCircleIcon,
  ClockIcon,
  CheckCircleIcon,
  XCircleIcon
} from '@heroicons/react/24/outline'

interface Tournament {
  id: string
  name: string
  description: string
  startDate: string
  endDate: string
  registrationStartDate: string
  registrationEndDate: string
  location: string
  maxParticipants: number
  entryFee: number
  prizePool: number
  rules: string
  format: string
  isOnline: boolean
  status: string
  isRegistrationOpen: boolean
  hasStarted: boolean
  hasEnded: boolean
  spotsRemaining: number
  organizer: {
    id: string
    name: string
    username: string
    email: string
  }
  videogame: {
    id: string
    name: string
  }
  participants: Array<{
    id: string
    registeredAt: string
    user: {
      id: string
      name: string
      username: string
    }
  }>
  _count: {
    participants: number
  }
}

export default function TournamentDetailPage() {
  const { data: session } = useSession()
  const router = useRouter()
  const params = useParams()
  const [tournament, setTournament] = useState<Tournament | null>(null)
  const [loading, setLoading] = useState(true)
  const [registering, setRegistering] = useState(false)
  const [error, setError] = useState('')
  const [isRegistered, setIsRegistered] = useState(false)

  const tournamentId = params.id as string

  useEffect(() => {
    const fetchTournament = async () => {
      try {
        const response = await fetch(`/api/tournaments/${tournamentId}`)
        if (response.ok) {
          const data = await response.json()
          setTournament(data)
          
          // Verificar si el usuario está registrado
          if (session?.user?.id && data.participants) {
            const userParticipant = data.participants.find(
              (p: any) => p.user.id === session.user.id
            )
            setIsRegistered(!!userParticipant)
          }
        } else {
          setError('Tournament not found')
        }
      } catch (error) {
        setError('Failed to load tournament')
      } finally {
        setLoading(false)
      }
    }

    if (tournamentId) {
      fetchTournament()
    }
  }, [tournamentId, session])

  const handleRegister = async () => {
    if (!session) {
      router.push('/auth/signin')
      return
    }

    setRegistering(true)
    try {
      const response = await fetch(`/api/tournaments/${tournamentId}/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        }
      })

      if (response.ok) {
        setIsRegistered(true)
        // Refrescar los datos del torneo
        const tournamentResponse = await fetch(`/api/tournaments/${tournamentId}`)
        if (tournamentResponse.ok) {
          const data = await tournamentResponse.json()
          setTournament(data)
        }
      } else {
        const errorData = await response.json()
        setError(errorData.error || 'Failed to register')
      }
    } catch (error) {
      setError('Failed to register for tournament')
    } finally {
      setRegistering(false)
    }
  }

  const handleUnregister = async () => {
    setRegistering(true)
    try {
      const response = await fetch(`/api/tournaments/${tournamentId}/register`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json'
        }
      })

      if (response.ok) {
        setIsRegistered(false)
        // Refrescar los datos del torneo
        const tournamentResponse = await fetch(`/api/tournaments/${tournamentId}`)
        if (tournamentResponse.ok) {
          const data = await tournamentResponse.json()
          setTournament(data)
        }
      } else {
        const errorData = await response.json()
        setError(errorData.error || 'Failed to unregister')
      }
    } catch (error) {
      setError('Failed to unregister from tournament')
    } finally {
      setRegistering(false)
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      UPCOMING: { color: 'bg-blue-100 text-blue-800', icon: ClockIcon },
      REGISTRATION_OPEN: { color: 'bg-green-100 text-green-800', icon: CheckCircleIcon },
      ACTIVE: { color: 'bg-yellow-100 text-yellow-800', icon: TrophyIcon },
      COMPLETED: { color: 'bg-gray-100 text-gray-800', icon: CheckCircleIcon },
      CANCELLED: { color: 'bg-red-100 text-red-800', icon: XCircleIcon }
    }

    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.UPCOMING
    const IconComponent = config.icon

    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.color}`}>
        <IconComponent className="w-4 h-4 mr-1" />
        {status.replace('_', ' ')}
      </span>
    )
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </div>
    )
  }

  if (error || !tournament) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Tournament Not Found</h1>
            <p className="text-gray-600 mb-8">{error}</p>
            <button
              onClick={() => router.push('/tournaments')}
              className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors"
            >
              Back to Tournaments
            </button>
          </div>
        </div>
      </div>
    )
  }

  const isUserRegistered = tournament.participants.some(p => p.user.id === session?.user?.id)
  const canRegister = tournament.isRegistrationOpen && !isUserRegistered && tournament.spotsRemaining > 0

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm border p-6 mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div className="flex-1">
              <div className="flex items-center mb-4">
                <TrophyIcon className="h-8 w-8 text-blue-600 mr-3" />
                <h1 className="text-3xl font-bold text-gray-900">{tournament.name}</h1>
                <div className="ml-4">
                  {getStatusBadge(tournament.status)}
                </div>
              </div>
              <p className="text-gray-600 mb-4">{tournament.description}</p>
              <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                <span className="flex items-center">
                  <UsersIcon className="h-4 w-4 mr-1" />
                  {tournament._count.participants}/{tournament.maxParticipants} participants
                </span>
                <span className="flex items-center">
                  <MapPinIcon className="h-4 w-4 mr-1" />
                  {tournament.location}
                </span>
                <span className="flex items-center">
                  <CurrencyDollarIcon className="h-4 w-4 mr-1" />
                  Entry: ${tournament.entryFee} | Prize: ${tournament.prizePool}
                </span>
              </div>
            </div>
            
            <div className="mt-6 lg:mt-0 lg:ml-6">
              {/* Registration Section */}
              {tournament.status === 'REGISTRATION_OPEN' && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-green-900 mb-2">
                        Registration Open
                      </h3>
                      <p className="text-green-700">
                        {tournament.spotsRemaining} spots remaining out of {tournament.maxParticipants}
                      </p>
                      {tournament.entryFee > 0 && (
                        <p className="text-green-600 font-medium mt-1">
                          Entry Fee: ${tournament.entryFee}
                        </p>
                      )}
                    </div>
                    {session ? (
                      isRegistered ? (
                        <div className="flex flex-col items-end space-y-2">
                          <span className="text-green-700 font-medium">✓ Registered</span>
                          <button
                            onClick={handleUnregister}
                            disabled={registering}
                            className="bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            {registering ? 'Processing...' : 'Unregister'}
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={handleRegister}
                          disabled={registering || tournament.spotsRemaining === 0}
                          className="bg-green-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {registering ? 'Registering...' : 
                           tournament.spotsRemaining === 0 ? 'Tournament Full' : 'Register Now'}
                        </button>
                      )
                    ) : (
                      <button
                        onClick={() => router.push('/auth/signin')}
                        className="bg-green-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-green-700"
                      >
                        Sign In to Register
                      </button>
                    )}
                  </div>
                </div>
              )}

              {tournament.status === 'UPCOMING' && isRegistered && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-blue-900 mb-2">
                        You're Registered!
                      </h3>
                      <p className="text-blue-700">
                        Tournament starts {new Date(tournament.startDate).toLocaleDateString()}
                      </p>
                    </div>
                    <span className="text-blue-700 font-medium">✓ Registered</span>
                  </div>
                </div>
              )}
              

            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Tournament Details */}
          <div className="lg:col-span-2 space-y-8">
            {/* Schedule */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                <CalendarIcon className="h-5 w-5 mr-2" />
                Schedule
              </h2>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="font-medium text-gray-700">Registration Opens</span>
                  <span className="text-gray-600">{formatDate(tournament.registrationStartDate)}</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="font-medium text-gray-700">Registration Closes</span>
                  <span className="text-gray-600">{formatDate(tournament.registrationEndDate)}</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="font-medium text-gray-700">Tournament Starts</span>
                  <span className="text-gray-600">{formatDate(tournament.startDate)}</span>
                </div>
                <div className="flex justify-between items-center py-3">
                  <span className="font-medium text-gray-700">Tournament Ends</span>
                  <span className="text-gray-600">{formatDate(tournament.endDate)}</span>
                </div>
              </div>
            </div>

            {/* Rules */}
            {tournament.rules && (
              <div className="bg-white rounded-lg shadow-sm border p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                  <InformationCircleIcon className="h-5 w-5 mr-2" />
                  Rules & Information
                </h2>
                <div className="prose prose-sm max-w-none">
                  <p className="whitespace-pre-wrap text-gray-700">{tournament.rules}</p>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Tournament Info */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Tournament Info</h3>
              <div className="space-y-3">
                <div>
                  <span className="text-sm font-medium text-gray-500">Game</span>
                  <p className="text-gray-900">{tournament.videogame.name}</p>
                </div>
                <div>
                  <span className="text-sm font-medium text-gray-500">Format</span>
                  <p className="text-gray-900">{tournament.format.replace('_', ' ')}</p>
                </div>
                <div>
                  <span className="text-sm font-medium text-gray-500">Organizer</span>
                  <p className="text-gray-900">{tournament.organizer.name}</p>
                  <p className="text-sm text-gray-500">@{tournament.organizer.username}</p>
                </div>
              </div>
            </div>

            {/* Participants */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Participants ({tournament._count.participants})
              </h3>
              
              {tournament.participants.length > 0 ? (
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {tournament.participants.map((participant, index) => (
                    <div key={participant.id} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-b-0">
                      <div>
                        <p className="font-medium text-gray-900">{participant.user.name}</p>
                        <p className="text-sm text-gray-500">@{participant.user.username}</p>
                      </div>
                      <span className="text-xs text-gray-400">#{index + 1}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-center py-4">No participants yet</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}