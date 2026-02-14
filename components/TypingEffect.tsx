'use client'

import { useState, useEffect } from 'react'

interface TypingEffectProps {
  text: string
  speed?: number
  className?: string
  delay?: number
  showCursor?: boolean
}

export default function TypingEffect({ text, speed = 30, className = '', delay = 0, showCursor = true }: TypingEffectProps) {
  const [displayedText, setDisplayedText] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    // Start delay
    if (!started && delay > 0) {
      const startTimeout = setTimeout(() => {
        setStarted(true)
      }, delay)
      return () => clearTimeout(startTimeout)
    }

    if ((started || delay === 0) && currentIndex < text.length) {
      const char = text[currentIndex]
      // Variable speed: faster for spaces, slower for punctuation
      let charSpeed = speed
      if (char === ' ') {
        charSpeed = speed * 0.5 // Faster for spaces
      } else if (char === '-' || char === '.') {
        charSpeed = speed * 1.5 // Slower for punctuation
      }
      
      const timeout = setTimeout(() => {
        setDisplayedText(prev => prev + char)
        setCurrentIndex(prev => prev + 1)
      }, charSpeed)

      return () => clearTimeout(timeout)
    }
  }, [currentIndex, text, speed, delay, started])

  // Only show cursor when actively typing or when finished (but not during delay)
  const isActivelyTyping = (started || delay === 0) && currentIndex < text.length
  const isFinished = currentIndex >= text.length && displayedText.length > 0
  
  return (
    <span className={className}>
      {displayedText.split('').map((char, index) => (
        <span
          key={index}
          className="inline-block animate-[fadeIn_0.1s_ease-in]"
          style={{
            animationDelay: `${index * 0.01}s`,
          }}
        >
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
      {showCursor && (isActivelyTyping || isFinished) && <span className="animate-pulse ml-1">|</span>}
    </span>
  )
}
