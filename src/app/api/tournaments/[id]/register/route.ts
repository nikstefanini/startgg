import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      )
    }

    const tournamentId = params.id

    // Verificar que el torneo existe
    const tournament = await prisma.tournament.findUnique({
      where: { id: tournamentId },
      include: {
        _count: {
          select: { participants: true }
        }
      }
    })

    if (!tournament) {
      return NextResponse.json(
        { error: 'Tournament not found' },
        { status: 404 }
      )
    }

    // Verificar que el torneo está abierto para registro
    if (tournament.status !== 'REGISTRATION_OPEN') {
      return NextResponse.json(
        { error: 'Tournament registration is not open' },
        { status: 400 }
      )
    }

    // Verificar que no está lleno
    if (tournament._count.participants >= tournament.maxParticipants) {
      return NextResponse.json(
        { error: 'Tournament is full' },
        { status: 400 }
      )
    }

    // Verificar que el usuario no está ya registrado
    const existingParticipant = await prisma.participant.findUnique({
      where: {
        userId_tournamentId: {
          userId: session.user.id,
          tournamentId: tournamentId
        }
      }
    })

    if (existingParticipant) {
      return NextResponse.json(
        { error: 'Already registered for this tournament' },
        { status: 400 }
      )
    }

    // Registrar al usuario
    const participant = await prisma.participant.create({
      data: {
        userId: session.user.id,
        tournamentId: tournamentId,
        registeredAt: new Date()
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            username: true
          }
        }
      }
    })

    return NextResponse.json({
      message: 'Successfully registered for tournament',
      participant
    })

  } catch (error) {
    console.error('Error registering for tournament:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      )
    }

    const tournamentId = params.id

    // Verificar que el torneo existe
    const tournament = await prisma.tournament.findUnique({
      where: { id: tournamentId }
    })

    if (!tournament) {
      return NextResponse.json(
        { error: 'Tournament not found' },
        { status: 404 }
      )
    }

    // Verificar que el usuario está registrado
    const participant = await prisma.participant.findUnique({
      where: {
        userId_tournamentId: {
          userId: session.user.id,
          tournamentId: tournamentId
        }
      }
    })

    if (!participant) {
      return NextResponse.json(
        { error: 'Not registered for this tournament' },
        { status: 400 }
      )
    }

    // Verificar que el torneo aún permite cancelaciones
    if (tournament.status === 'ACTIVE' || tournament.status === 'COMPLETED') {
      return NextResponse.json(
        { error: 'Cannot unregister from active or completed tournament' },
        { status: 400 }
      )
    }

    // Eliminar la participación
    await prisma.participant.delete({
      where: {
        userId_tournamentId: {
          userId: session.user.id,
          tournamentId: tournamentId
        }
      }
    })

    return NextResponse.json({
      message: 'Successfully unregistered from tournament'
    })

  } catch (error) {
    console.error('Error unregistering from tournament:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}