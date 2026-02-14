'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'

interface StylizedXProps {
  size?: number
  animated?: boolean
  className?: string
  delay?: number // Delay for staggered animation
}

export default function StylizedX({ size = 32, animated = true, className = '', delay = 0 }: StylizedXProps) {
  const [designIndex, setDesignIndex] = useState(0)
  const padding = size * 0.15
  const strokeWidth = size * 0.12
  
  // Cycle through designs every 1 second
  useEffect(() => {
    if (!animated) return
    
    const interval = setInterval(() => {
      setDesignIndex((prev) => (prev + 1) % 8) // 8 different designs
    }, 1000)
    
    return () => clearInterval(interval)
  }, [animated])

  // Design 1: Clean lowercase x
  const Design1 = () => (
    <>
      <line
        x1={padding}
        y1={padding}
        x2={size - padding}
        y2={size - padding}
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <line
        x1={size - padding}
        y1={padding}
        x2={padding}
        y2={size - padding}
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </>
  )

  // Design 2: Pixelated/8-bit X
  const Design2 = () => {
    const pixelSize = size / 8
    const pixels = [0, 1, 2, 3, 4, 5, 6, 7]
    return (
      <>
        {pixels.map((i) => (
          <rect
            key={`tl-${i}`}
            x={i * pixelSize + pixelSize * 0.1}
            y={i * pixelSize + pixelSize * 0.1}
            width={pixelSize * 0.8}
            height={pixelSize * 0.8}
            fill="currentColor"
          />
        ))}
        {pixels.map((i) => (
          <rect
            key={`tr-${i}`}
            x={size - (i + 1) * pixelSize + pixelSize * 0.1}
            y={i * pixelSize + pixelSize * 0.1}
            width={pixelSize * 0.8}
            height={pixelSize * 0.8}
            fill="currentColor"
          />
        ))}
      </>
    )
  }

  // Design 3: Curved/Swirl X
  const Design3 = () => (
    <>
      <path
        d={`M ${padding} ${padding} Q ${size * 0.3} ${size * 0.3} ${size / 2} ${size / 2} T ${size - padding} ${size - padding}`}
        stroke="currentColor"
        strokeWidth={strokeWidth * 1.2}
        fill="none"
        strokeLinecap="round"
      />
      <path
        d={`M ${size - padding} ${padding} Q ${size * 0.7} ${size * 0.3} ${size / 2} ${size / 2} T ${padding} ${size - padding}`}
        stroke="currentColor"
        strokeWidth={strokeWidth * 1.2}
        fill="none"
        strokeLinecap="round"
      />
    </>
  )

  // Design 4: Geometric Angular X
  const Design4 = () => {
    const mid = size / 2
    const offset = size * 0.15
    return (
      <>
        <polygon
          points={`${padding},${padding} ${mid - offset},${mid} ${padding},${size - padding} ${mid + offset},${mid}`}
          fill="currentColor"
        />
        <polygon
          points={`${size - padding},${padding} ${mid + offset},${mid} ${size - padding},${size - padding} ${mid - offset},${mid}`}
          fill="currentColor"
        />
      </>
    )
  }

  // Design 5: Double-line Outline X
  const Design5 = () => (
    <>
      <line
        x1={padding}
        y1={padding}
        x2={size - padding}
        y2={size - padding}
        stroke="currentColor"
        strokeWidth={strokeWidth * 0.6}
        strokeLinecap="round"
      />
      <line
        x1={padding + strokeWidth}
        y1={padding + strokeWidth}
        x2={size - padding - strokeWidth}
        y2={size - padding - strokeWidth}
        stroke="currentColor"
        strokeWidth={strokeWidth * 0.6}
        strokeLinecap="round"
      />
      <line
        x1={size - padding}
        y1={padding}
        x2={padding}
        y2={size - padding}
        stroke="currentColor"
        strokeWidth={strokeWidth * 0.6}
        strokeLinecap="round"
      />
      <line
        x1={size - padding - strokeWidth}
        y1={padding + strokeWidth}
        x2={padding + strokeWidth}
        y2={size - padding - strokeWidth}
        stroke="currentColor"
        strokeWidth={strokeWidth * 0.6}
        strokeLinecap="round"
      />
    </>
  )

  // Design 6: Dashed/Dotted X
  const Design6 = () => (
    <>
      <line
        x1={padding}
        y1={padding}
        x2={size - padding}
        y2={size - padding}
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={`${size * 0.15} ${size * 0.1}`}
      />
      <line
        x1={size - padding}
        y1={padding}
        x2={padding}
        y2={size - padding}
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={`${size * 0.15} ${size * 0.1}`}
      />
    </>
  )

  // Design 7: 3D/Shadow X
  const Design7 = () => {
    const shadowOffset = size * 0.03
    return (
      <>
        {/* Shadow layer */}
        <line
          x1={padding + shadowOffset}
          y1={padding + shadowOffset}
          x2={size - padding + shadowOffset}
          y2={size - padding + shadowOffset}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          opacity="0.3"
        />
        <line
          x1={size - padding + shadowOffset}
          y1={padding + shadowOffset}
          x2={padding + shadowOffset}
          y2={size - padding + shadowOffset}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          opacity="0.3"
        />
        {/* Main layer */}
        <line
          x1={padding}
          y1={padding}
          x2={size - padding}
          y2={size - padding}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
        <line
          x1={size - padding}
          y1={padding}
          x2={padding}
          y2={size - padding}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
      </>
    )
  }

  // Design 8: Thick Bold X with rounded ends
  const Design8 = () => (
    <>
      <line
        x1={padding}
        y1={padding}
        x2={size - padding}
        y2={size - padding}
        stroke="currentColor"
        strokeWidth={strokeWidth * 2}
        strokeLinecap="round"
      />
      <line
        x1={size - padding}
        y1={padding}
        x2={padding}
        y2={size - padding}
        stroke="currentColor"
        strokeWidth={strokeWidth * 2}
        strokeLinecap="round"
      />
    </>
  )

  const designs = [
    <Design1 key="design1" />,
    <Design2 key="design2" />,
    <Design3 key="design3" />,
    <Design4 key="design4" />,
    <Design5 key="design5" />,
    <Design6 key="design6" />,
    <Design7 key="design7" />,
    <Design8 key="design8" />,
  ]

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className={`inline-block align-middle ${className}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: delay * 0.1 }}
    >
      <AnimatePresence mode="wait">
        <motion.g
          key={designIndex}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.3 }}
        >
          {designs[designIndex]}
        </motion.g>
      </AnimatePresence>
    </motion.svg>
  )
}
