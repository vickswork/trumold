'use client'

import TrumoldXLogo from './TrumoldXLogo'

interface TrumoldXLogoDarkProps {
  className?: string
  size?: 'sm' | 'md' | 'lg'
  animated?: boolean
}

// Dark version for use on dark backgrounds (white text)
export default function TrumoldXLogoDark({ className = '', size = 'md', animated = true }: TrumoldXLogoDarkProps) {
  return (
    <div className={`bg-black p-4 inline-block ${className}`}>
      <TrumoldXLogo size={size} animated={animated} className="text-white" />
    </div>
  )
}
