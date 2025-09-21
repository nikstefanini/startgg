import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

interface RouteParams {
  params: {
    id: string
  }
}

// GET - Obtener torneo por ID
export async function GET(
  request: NextRequest,
  { params }: RouteParams
) {
  try {
    const { id } = params

    const tournament = await prisma.tournament.findUnique({
      where: { id },
      include: {
        organizer: {
          select: {
            id: true,
            name: true,
            username: true,
            email: true
          }
        },
        videogame: {
          select: {
            id: true,
            name: true
          }
        },
        participants: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                username: true
              }
            }
          },
          orderBy: {
            registeredAt: 'asc'
          }
        },
        _count: {
          select: {
            participants: true
          }
        }
      }
    })

    if (!tournament) {
      return NextResponse.json(
        { error: 'Tournament not found' },
        { status: 404 }
      )
    }

    // Calcular estado del torneo
    const now = new Date()
    let status = tournament.status

    if (status === 'UPCOMING') {
      if (now >= tournament.registrationStartDate && now <= tournament.registrationEndDate) {
        status = 'REGISTRATION_OPEN'
      } else if (now >= tournament.startDate) {
        status = 'ACTIVE'
      }
    }

    const tournamentWithStatus = {
      ...tournament,
      status,
      isRegistrationOpen: now >= tournament.registrationStartDate && now <= tournament.registrationEndDate,
      hasStarted: now >= tournament.startDate,
      hasEnded: now >= tournament.endDate,
      spotsRemaining: tournament.maxParticipants - tournament._count.participants
    }

    return NextResponse.json(tournamentWithStatus)

  } catch (error) {
    console.error('Error fetching tournament:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}