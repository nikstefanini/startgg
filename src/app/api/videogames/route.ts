import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// GET - Obtener videojuegos
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const search = searchParams.get('search') || ''

    const where = search ? {
      name: {
        contains: search,
        mode: 'insensitive' as const
      }
    } : {}

    const videogames = await prisma.videogame.findMany({
      where,
      orderBy: { name: 'asc' },
      include: {
        _count: {
          select: {
            tournaments: true
          }
        }
      }
    })

    return NextResponse.json(videogames)

  } catch (error) {
    console.error('Error fetching videogames:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}