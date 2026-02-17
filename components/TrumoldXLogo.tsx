'use client'

import StylizedX from './StylizedX'

interface TrumoldXLogoProps {
  className?: string
  size?: 'sm' | 'md' | 'lg'
  animated?: boolean
}

export default function TrumoldXLogo({ className = '', size = 'md', animated = true }: TrumoldXLogoProps) {
  const sizeClasses = {
    sm: 'text-lg sm:text-xl',
    md: 'text-2xl sm:text-3xl md:text-4xl',
    lg: 'text-4xl sm:text-5xl md:text-6xl',
  }

  const xSizes = {
    // Slightly larger than font size so the X visually matches cap height
    sm: 22,
    md: 32,
    lg: 46,
  }

  return (
    <div className={`flex items-center ${className}`}>
      <span className={`${sizeClasses[size]} font-bold tracking-wider uppercase relative inline-block font-nakamoto`} style={{ letterSpacing: '0.05em' }}>
        TRUMOLD
        {/* Square dot accent positioned above and slightly to the right of D (7th character) */}
        <span 
          className="absolute inline-block bg-current"
          style={{ 
            width: size === 'sm' ? '3px' : size === 'md' ? '4px' : '5px',
            height: size === 'sm' ? '3px' : size === 'md' ? '4px' : '5px',
            top: size === 'sm' ? '4px' : size === 'md' ? '5px' : '6px',
            // Position at D (7th character): 6 characters (TRUMOL) + ~0.8ch (center of D) + right offset
            // Adjusted for mobile - increased offset to move it more to the right
            left: size === 'sm' ? 'calc(6ch + 0.9ch + 0.6em)' : size === 'md' ? 'calc(6ch + 0.95ch + 0.5em)' : 'calc(6ch + 1.05ch + 0.6em)',
          }}
        />
      </span>
      {/* Stylized X */}
      <span className="inline-flex items-center align-middle ml-1">
        <StylizedX 
          size={xSizes[size]} 
          animated={animated}
        />
      </span>
    </div>
  )
}
