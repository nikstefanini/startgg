import { render, screen, waitFor } from '@testing-library/react'
import { SessionProvider } from 'next-auth/react'
import TournamentsPage from '@/app/tournaments/page'

// Mock fetch
global.fetch = jest.fn()

// Mock next/navigation
jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: jest.fn(),
    replace: jest.fn(),
    prefetch: jest.fn(),
  }),
  useSearchParams: () => ({
    get: jest.fn(),
  }),
  usePathname: () => '/tournaments',
}))

const mockTournaments = [
  {
    id: '1',
    name: 'Test Tournament',
    description: 'A test tournament',
    videogame: { name: 'Test Game' },
    startDate: '2024-01-15T10:00:00Z',
    location: 'Test Location',
    isOnline: false,
    maxParticipants: 32,
    _count: { participants: 15 },
    prizePool: 1000,
    status: 'upcoming',
    organizer: { name: 'Test Organizer' }
  }
]

describe('Tournaments Page', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('renders tournaments list', async () => {
    ;(fetch as jest.Mock)
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          tournaments: mockTournaments,
          pagination: { pages: 1 }
        })
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [{ id: '1', name: 'Test Game' }]
      })

    render(
      <SessionProvider session={null}>
        <TournamentsPage />
      </SessionProvider>
    )

    await waitFor(() => {
      expect(screen.getByText('Test Tournament')).toBeInTheDocument()
    })

    expect(screen.getByText('15/32 participants')).toBeInTheDocument()
  })

  it('shows loading state', () => {
    ;(fetch as jest.Mock).mockImplementation(() => new Promise(() => {}))

    render(
      <SessionProvider session={null}>
        <TournamentsPage />
      </SessionProvider>
    )

    expect(screen.getByText('Loading tournaments...')).toBeInTheDocument()
  })

  it('shows empty state when no tournaments', async () => {
    ;(fetch as jest.Mock)
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          tournaments: [],
          pagination: { pages: 0 }
        })
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => []
      })

    render(
      <SessionProvider session={null}>
        <TournamentsPage />
      </SessionProvider>
    )

    await waitFor(() => {
      expect(screen.getByText('No tournaments found')).toBeInTheDocument()
    })
  })
})