# Start.gg Clone

A modern tournament management platform built with Next.js 13, TypeScript, Prisma, and PostgreSQL.

## Features

- 🔐 **Authentication**: Google OAuth integration with NextAuth.js
- 🏆 **Tournament Management**: Create, manage, and participate in tournaments
- 🎮 **Multi-Game Support**: Support for various video games
- 👥 **User Profiles**: Comprehensive user management system
- 📱 **Responsive Design**: Mobile-first responsive UI
- 🐳 **Docker Support**: Full containerization with Docker Compose
- 🧪 **Testing**: Comprehensive test suite with Jest and React Testing Library

## Tech Stack

- **Frontend**: Next.js 13 (App Router), TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, Prisma ORM
- **Database**: PostgreSQL
- **Authentication**: NextAuth.js with Google OAuth
- **Testing**: Jest, React Testing Library
- **Containerization**: Docker, Docker Compose

## Getting Started

### Prerequisites

- Node.js 18+ 
- PostgreSQL (or use Docker)
- Google OAuth credentials

### Local Development

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd startgg
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Fill in your environment variables:
   ```env
   DATABASE_URL="postgresql://username:password@localhost:5432/startgg"
   NEXTAUTH_URL="http://localhost:3000"
   NEXTAUTH_SECRET="your-secret-key"
   GOOGLE_CLIENT_ID="your-google-client-id"
   GOOGLE_CLIENT_SECRET="your-google-client-secret"
   ```

4. **Set up the database**
   ```bash
   npm run db:generate
   npm run db:push
   npm run db:seed
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

### Docker Development

1. **Start with Docker Compose (Development)**
   ```bash
   npm run docker:dev
   ```

2. **Start with Docker Compose (Production)**
   ```bash
   npm run docker:run
   ```

3. **Stop Docker services**
   ```bash
   npm run docker:stop
   ```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run test` - Run tests
- `npm run test:watch` - Run tests in watch mode
- `npm run test:coverage` - Run tests with coverage
- `npm run type-check` - Run TypeScript type checking
- `npm run db:generate` - Generate Prisma client
- `npm run db:push` - Push schema to database
- `npm run db:seed` - Seed database with sample data

## Project Structure

```
src/
├── app/                    # Next.js 13 app directory
│   ├── api/               # API routes
│   ├── auth/              # Authentication pages
│   ├── tournaments/       # Tournament pages
│   └── profile/           # User profile pages
├── components/            # Reusable components
├── lib/                   # Utility libraries
├── __tests__/            # Test files
└── types/                # TypeScript type definitions

prisma/
├── schema.prisma         # Database schema
└── seed.ts              # Database seeding script
```

## API Endpoints

### Authentication
- `GET /api/auth/*` - NextAuth.js endpoints

### Tournaments
- `GET /api/tournaments` - List tournaments with filtering
- `POST /api/tournaments` - Create new tournament
- `GET /api/tournaments/[id]` - Get tournament details
- `POST /api/tournaments/[id]/register` - Register for tournament
- `DELETE /api/tournaments/[id]/register` - Unregister from tournament

### Videogames
- `GET /api/videogames` - List all videogames

### Users
- `GET /api/users/[id]` - Get user profile
- `PUT /api/users/[id]` - Update user profile

## Database Schema

The application uses the following main entities:

- **User**: User accounts and profiles
- **Tournament**: Tournament information and settings
- **Videogame**: Supported games
- **Participant**: Tournament registrations
- **Account/Session**: NextAuth.js tables

## Testing

Run the test suite:

```bash
# Run all tests
npm run test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

## Deployment

### Docker Production

1. **Build the Docker image**
   ```bash
   npm run docker:build
   ```

2. **Run with Docker Compose**
   ```bash
   npm run docker:run
   ```

### Manual Deployment

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Set up production database**
   ```bash
   npm run db:generate
   npm run db:push
   ```

3. **Start the production server**
   ```bash
   npm start
   ```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `DATABASE_URL` | PostgreSQL connection string | Yes |
| `NEXTAUTH_URL` | Application URL | Yes |
| `NEXTAUTH_SECRET` | NextAuth.js secret key | Yes |
| `GOOGLE_CLIENT_ID` | Google OAuth client ID | Yes |
| `GOOGLE_CLIENT_SECRET` | Google OAuth client secret | Yes |

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
