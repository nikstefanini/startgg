'use client'

import Link from 'next/link'
import { ArrowRightIcon, TrophyIcon, UsersIcon, CalendarIcon } from '@heroicons/react/24/outline'
import { useSession } from 'next-auth/react'
import Navbar from '@/components/layout/Navbar'

export default function HomePage() {
  const { data: session } = useSession()

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-100">
      <Navbar />

      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-secondary-900 mb-6">
              The Ultimate
              <span className="gradient-text block">Tournament Platform</span>
            </h1>
            <p className="text-xl text-secondary-600 mb-8 max-w-3xl mx-auto">
              Create, manage, and participate in esports tournaments with ease. 
              From local gaming events to international championships.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {session ? (
                <Link href="/tournaments/create" className="btn-primary text-lg px-8 py-3">
                  Create Tournament
                  <ArrowRightIcon className="ml-2 h-5 w-5" />
                </Link>
              ) : (
                <Link href="/auth/signin" className="btn-primary text-lg px-8 py-3">
                  Get Started
                  <ArrowRightIcon className="ml-2 h-5 w-5" />
                </Link>
              )}
              <Link href="/tournaments" className="btn-secondary text-lg px-8 py-3">
                Browse Tournaments
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-secondary-900 mb-4">
              Everything you need to run tournaments
            </h2>
            <p className="text-lg text-secondary-600 max-w-2xl mx-auto">
              Powerful tools designed for tournament organizers and players alike
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="card text-center">
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <TrophyIcon className="h-6 w-6 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-secondary-900 mb-2">Tournament Management</h3>
              <p className="text-secondary-600">
                Create and manage tournaments with customizable brackets, rules, and formats
              </p>
            </div>

            <div className="card text-center">
              <div className="w-12 h-12 bg-success-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <UsersIcon className="h-6 w-6 text-success-600" />
              </div>
              <h3 className="text-xl font-semibold text-secondary-900 mb-2">Player Registration</h3>
              <p className="text-secondary-600">
                Easy registration system with player profiles, teams, and skill tracking
              </p>
            </div>

            <div className="card text-center">
              <div className="w-12 h-12 bg-warning-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <CalendarIcon className="h-6 w-6 text-warning-600" />
              </div>
              <h3 className="text-xl font-semibold text-secondary-900 mb-2">Event Scheduling</h3>
              <p className="text-secondary-600">
                Advanced scheduling with time zones, notifications, and calendar integration
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-primary-600 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to get started?
          </h2>
          <p className="text-xl text-primary-100 mb-8">
            Join thousands of tournament organizers and players worldwide
          </p>
          <Link href="/auth/signup" className="bg-white text-primary-600 hover:bg-primary-50 font-medium py-3 px-8 rounded-lg transition-colors duration-200">
            Get Started Today
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-secondary-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <TrophyIcon className="h-6 w-6 text-primary-400" />
                <span className="ml-2 text-lg font-bold">StartGG Clone</span>
              </div>
              <p className="text-secondary-400">
                The ultimate tournament management platform for the gaming community.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Platform</h3>
              <ul className="space-y-2 text-secondary-400">
                <li><Link href="/tournaments" className="hover:text-white transition-colors">Tournaments</Link></li>
                <li><Link href="/players" className="hover:text-white transition-colors">Players</Link></li>
                <li><Link href="/games" className="hover:text-white transition-colors">Games</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-secondary-400">
                <li><Link href="/help" className="hover:text-white transition-colors">Help Center</Link></li>
                <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
                <li><Link href="/api" className="hover:text-white transition-colors">API</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Legal</h3>
              <ul className="space-y-2 text-secondary-400">
                <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link></li>
                <li><Link href="/terms" className="hover:text-white transition-colors">Terms</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-secondary-800 mt-8 pt-8 text-center text-secondary-400">
            <p>&copy; 2024 StartGG Clone. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}