'use client'

import Link from 'next/link'
import { useState } from 'react'
import TrumoldXLogo from './TrumoldXLogo'

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed top-0 z-50 glass-nav border-b border-white/20">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-14 md:h-16">
          <Link href="/" className="flex items-center shrink-0">
            <TrumoldXLogo size="sm" className="text-white md:hidden" />
            <TrumoldXLogo size="md" className="text-white hidden md:flex" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-5">
            <Link href="/capabilities" className="text-white hover:text-white/80 font-medium transition">
              Capabilities
            </Link>
            <Link href="/who-we-serve" className="text-white hover:text-white/80 font-medium transition">
              Who We Serve
            </Link>
            <Link href="/how-it-works" className="text-white hover:text-white/80 font-medium transition">
              How It Works
            </Link>
            <Link href="/about" className="text-white hover:text-white/80 font-medium transition">
              About Us
            </Link>
            <Link 
              href="/partner" 
              className="bg-gray-900 text-white px-6 py-2 rounded-md font-medium hover:bg-gray-800 transition"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-md text-white hover:text-white/80"
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 space-y-4">
            <Link href="/capabilities" className="block text-white hover:text-white/80 font-medium">
              Capabilities
            </Link>
            <Link href="/who-we-serve" className="block text-white hover:text-white/80 font-medium">
              Who We Serve
            </Link>
            <Link href="/how-it-works" className="block text-white hover:text-white/80 font-medium">
              How It Works
            </Link>
            <Link href="/about" className="block text-white hover:text-white/80 font-medium">
              About Us
            </Link>
            <Link 
              href="/partner" 
              className="block bg-gray-900 text-white px-6 py-2 rounded-md font-medium text-center"
            >
              Get Started
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}
