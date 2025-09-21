import { render, screen } from '@testing-library/react'
import { SessionProvider } from 'next-auth/react'
import Navbar from '@/components/layout/Navbar'

// Mock next/link
jest.mock('next/link', () => {
  return ({ children, href }: { children: React.ReactNode; href: string }) => {
    return <a href={href}>{children}</a>
  }
})

// Mock next-auth/react
jest.mock('next-auth/react', () => ({
  SessionProvider: ({ children }: { children: React.ReactNode }) => children,
  useSession: jest.fn(),
  signOut: jest.fn()
}))

// Mock next/navigation
jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: jest.fn(),
    replace: jest.fn(),
    back: jest.fn()
  })
}))

const mockSession = {
  user: {
    id: '1',
    name: 'Test User',
    username: 'testuser',
    email: 'test@example.com',
    image: null,
  },
  expires: '2024-12-31',
}

describe('Navbar', () => {
  const { useSession } = require('next-auth/react')

  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('renders the logo and navigation links', () => {
    useSession.mockReturnValue({ data: null, status: 'unauthenticated' })

    render(<Navbar />)

    expect(screen.getByText('StartGG Clone')).toBeInTheDocument()
    expect(screen.getByText('Torneos')).toBeInTheDocument()
  })

  it('shows user menu when authenticated', () => {
    useSession.mockReturnValue({ data: mockSession, status: 'authenticated' })

    render(<Navbar />)

    expect(screen.getByText('Hola, Test User')).toBeInTheDocument()
    expect(screen.queryByText('Iniciar Sesión')).not.toBeInTheDocument()
  })

  it('shows sign in button when not authenticated', () => {
    useSession.mockReturnValue({ data: null, status: 'unauthenticated' })

    render(<Navbar />)

    expect(screen.getByText('Iniciar Sesión')).toBeInTheDocument()
    expect(screen.queryByText('Hola, Test User')).not.toBeInTheDocument()
  })
})