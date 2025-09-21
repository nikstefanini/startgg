import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // Crear videojuegos
  const streetFighter6 = await prisma.videogame.create({
    data: {
      name: 'Street Fighter 6',
      slug: 'street-fighter-6',
      displayName: 'SF6',
      images: JSON.stringify({
        banner: '/images/games/sf6-banner.jpg',
        icon: '/images/games/sf6-icon.png'
      })
    }
  })

  const tekken8 = await prisma.videogame.create({
    data: {
      name: 'Tekken 8',
      slug: 'tekken-8',
      displayName: 'T8',
      images: JSON.stringify({
        banner: '/images/games/tekken8-banner.jpg',
        icon: '/images/games/tekken8-icon.png'
      })
    }
  })

  // Crear usuario organizador
  const organizer = await prisma.user.create({
    data: {
      email: 'organizer@startgg.com',
      username: 'tournament_organizer',
      slug: 'tournament-organizer',
      name: 'Tournament Organizer',
      bio: 'Organizador de torneos profesional',
      location: 'Ciudad de México, México',
      avatar: '/images/avatars/organizer.jpg'
    }
  })

  // Crear usuarios participantes
  const player1 = await prisma.user.create({
    data: {
      email: 'player1@example.com',
      username: 'FightingAce',
      slug: 'fighting-ace',
      name: 'Alex Rodriguez',
      bio: 'Jugador competitivo de fighting games',
      location: 'Guadalajara, México'
    }
  })

  const player2 = await prisma.user.create({
    data: {
      email: 'player2@example.com',
      username: 'ComboMaster',
      slug: 'combo-master',
      name: 'Maria Gonzalez',
      bio: 'Especialista en combos y setups',
      location: 'Monterrey, México'
    }
  })

  // Crear torneo
  const tournament = await prisma.tournament.create({
    data: {
      slug: 'mexico-fighting-championship-2024',
      name: 'Mexico Fighting Championship 2024',
      shortSlug: 'mfc2024',
      startAt: new Date('2024-03-15T10:00:00Z'),
      endAt: new Date('2024-03-17T20:00:00Z'),
      timezone: 'America/Mexico_City',
      registrationClosesAt: new Date('2024-03-10T23:59:59Z'),
      venueAddress: 'Centro de Convenciones, Ciudad de México',
      city: 'Ciudad de México',
      countryCode: 'MX',
      isOnline: false,
      description: 'El torneo de fighting games más grande de México',
      rules: 'Formato doble eliminación, mejor de 3 rondas',
      hashtag: '#MFC2024',
      website: 'https://mexicofightingchampionship.com',
      isRegistrationOpen: true,
      entrantSizeMax: 256,
      numAttendees: 0,
      isPublished: true,
      organizerId: organizer.id,
      images: JSON.stringify({
        banner: '/images/tournaments/mfc2024-banner.jpg',
        logo: '/images/tournaments/mfc2024-logo.png'
      })
    }
  })

  // Crear eventos del torneo
  const sf6Event = await prisma.event.create({
    data: {
      name: 'Street Fighter 6 Singles',
      slug: 'sf6-singles',
      startAt: new Date('2024-03-15T12:00:00Z'),
      numEntrants: 0,
      entrantSizeMax: 128,
      isOnline: false,
      tournamentId: tournament.id,
      videogameId: streetFighter6.id
    }
  })

  const tekken8Event = await prisma.event.create({
    data: {
      name: 'Tekken 8 Singles',
      slug: 'tekken-8-singles',
      startAt: new Date('2024-03-16T12:00:00Z'),
      numEntrants: 0,
      entrantSizeMax: 64,
      isOnline: false,
      tournamentId: tournament.id,
      videogameId: tekken8.id
    }
  })

  // Crear participantes
  const participant1 = await prisma.participant.create({
    data: {
      gamerTag: 'FightingAce',
      prefix: 'MX',
      userId: player1.id,
      tournamentId: tournament.id,
      eventId: sf6Event.id
    }
  })

  const participant2 = await prisma.participant.create({
    data: {
      gamerTag: 'ComboMaster',
      prefix: 'MX',
      userId: player2.id,
      tournamentId: tournament.id,
      eventId: sf6Event.id
    }
  })

  // Crear fases
  const sf6Phase = await prisma.phase.create({
    data: {
      name: 'Bracket Principal',
      bracketType: 'DOUBLE_ELIMINATION',
      numSeeds: 128,
      eventId: sf6Event.id
    }
  })

  // Crear grupo de fase
  const sf6PhaseGroup = await prisma.phaseGroup.create({
    data: {
      displayIdentifier: 'A1',
      numRounds: 7,
      numSeeds: 128,
      phaseId: sf6Phase.id
    }
  })

  console.log('✅ Base de datos poblada con datos de prueba')
  console.log(`📊 Torneo creado: ${tournament.name}`)
  console.log(`🎮 Eventos: ${sf6Event.name}, ${tekken8Event.name}`)
  console.log(`👥 Participantes: ${participant1.gamerTag}, ${participant2.gamerTag}`)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })