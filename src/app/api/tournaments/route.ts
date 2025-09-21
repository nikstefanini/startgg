import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

// Schema de validación para crear torneo
const createTournamentSchema = z.object({
  name: z.string().min(1, 'Tournament name is required'),
  description: z.string().min(1, 'Description is required'),
  videogameId: z.string().min(1, 'Game selection is required'),
  startDate: z.string().datetime(),
  endDate: z.string().datetime(),
  registrationStartDate: z.string().datetime(),
  registrationEndDate: z.string().datetime(),
  location: z.string().optional(),
  maxParticipants: z.number().min(4).max(1024),
  entryFee: z.number().min(0),
  prizePool: z.number().min(0),
  rules: z.string().optional(),
  format: z.enum(['SINGLE_ELIMINATION', 'DOUBLE_ELIMINATION', 'ROUND_ROBIN', 'SWISS']),
  isOnline: z.boolean()
})

// GET - Obtener torneos
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const search = searchParams.get('search') || ''
    const status = searchParams.get('status') || 'all'
    const game = searchParams.get('game') || ''

    const skip = (page - 1) * limit

    // Construir filtros
    const where: any = {}

    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } }
      ]
    }

    if (status !== 'all') {
      const now = new Date()
      switch (status) {
        case 'upcoming':
          where.startDate = { gt: now }
          break
        case 'active':
          where.AND = [
            { startDate: { lte: now } },
            { endDate: { gte: now } }
          ]
          break
        case 'completed':
          where.endDate = { lt: now }
          break
        case 'registration_open':
          where.AND = [
            { registrationStartDate: { lte: now } },
            { registrationEndDate: { gte: now } }
          ]
          break
      }
    }

    if (game) {
      where.videogameId = game
    }

    // Obtener torneos con paginación
    const [tournaments, total] = await Promise.all([
      prisma.tournament.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          organizer: {
            select: {
              id: true,
              name: true,
              username: true
            }
          },
          videogame: {
            select: {
              id: true,
              name: true
            }
          },
          _count: {
            select: {
              participants: true
            }
          }
        }
      }),
      prisma.tournament.count({ where })
    ])

    return NextResponse.json({
      tournaments,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    })

  } catch (error) {
    console.error('Error fetching tournaments:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// POST - Crear torneo
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      )
    }

    const body = await request.json()
    
    // Validar datos
    const validatedData = createTournamentSchema.parse(body)

    // Validar fechas
    const now = new Date()
    const startDate = new Date(validatedData.startDate)
    const endDate = new Date(validatedData.endDate)
    const regStartDate = new Date(validatedData.registrationStartDate)
    const regEndDate = new Date(validatedData.registrationEndDate)

    if (regStartDate >= regEndDate) {
      return NextResponse.json(
        { error: 'Registration end date must be after registration start date' },
        { status: 400 }
      )
    }

    if (startDate >= endDate) {
      return NextResponse.json(
        { error: 'Tournament end date must be after start date' },
        { status: 400 }
      )
    }

    if (regEndDate > startDate) {
      return NextResponse.json(
        { error: 'Registration must end before tournament starts' },
        { status: 400 }
      )
    }

    // Verificar que el videojuego existe
    const videogame = await prisma.videogame.findUnique({
      where: { id: validatedData.videogameId }
    })

    if (!videogame) {
      return NextResponse.json(
        { error: 'Invalid game selected' },
        { status: 400 }
      )
    }

    // Crear el torneo
    const tournament = await prisma.tournament.create({
      data: {
        name: validatedData.name,
        description: validatedData.description,
        videogameId: validatedData.videogameId,
        organizerId: session.user.id,
        startDate: startDate,
        endDate: endDate,
        registrationStartDate: regStartDate,
        registrationEndDate: regEndDate,
        location: validatedData.isOnline ? 'Online' : validatedData.location,
        maxParticipants: validatedData.maxParticipants,
        entryFee: validatedData.entryFee,
        prizePool: validatedData.prizePool,
        rules: validatedData.rules || '',
        format: validatedData.format,
        isOnline: validatedData.isOnline,
        status: 'UPCOMING'
      },
      include: {
        organizer: {
          select: {
            id: true,
            name: true,
            username: true
          }
        },
        videogame: {
          select: {
            id: true,
            name: true
          }
        }
      }
    })

    return NextResponse.json(tournament, { status: 201 })

  } catch (error) {
    console.error('Error creating tournament:', error)
    
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation error', details: error.errors },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}