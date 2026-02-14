import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'TrumolDX - Enterprise-Grade Diagnostic Infrastructure',
  description: 'Faster. Cheaper. Fully customizable. Built for telehealth platforms, clinical networks, payers, and healthcare operators.',
  icons: {
    icon: '/icon.svg',
    apple: '/icon.svg',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.cdnfonts.com/css/nakamoto" rel="stylesheet" />
      </head>
      <body style={{ fontFamily: "'Nakamoto', system-ui, sans-serif" }}>
        <Navigation />
        <main className="block overflow-visible" style={{ display: 'block' }}>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
