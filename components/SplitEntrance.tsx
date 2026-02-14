'use client'

import { useRef, useState, useEffect, type ReactNode } from 'react'

const LERP_FACTOR = 0.11
const SNAP_THRESHOLD = 0.002

interface SplitEntranceProps {
  left: ReactNode
  right: ReactNode | ((scrollProgress: number) => ReactNode)
  id?: string
  className?: string
  /** Delay in ms for right column fade-in after left (staggered). Default 0. */
  rightStaggerMs?: number
}

export default function SplitEntrance({
  left,
  right,
  id,
  className = '',
  rightStaggerMs = 0,
}: SplitEntranceProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const [progress, setProgress] = useState(0)
  const displayRef = useRef(0)
  const targetRef = useRef(0)
  const rafRef = useRef<number | null>(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const getProgress = () => {
      const rect = el.getBoundingClientRect()
      const windowHeight = typeof window !== 'undefined' ? window.innerHeight : 800
      const triggerPoint = windowHeight * 0.75
      if (rect.top > triggerPoint) {
        return 0
      }
      const visible = triggerPoint - rect.top
      const sectionHeight = rect.height
      const total = sectionHeight + windowHeight * 0.25
      const p = Math.min(1, Math.max(0, visible / total))
      return p
    }

    const tick = () => {
      const target = targetRef.current
      let display = displayRef.current
      display += (target - display) * LERP_FACTOR
      if (Math.abs(display - target) < SNAP_THRESHOLD) {
        display = target
      }
      displayRef.current = display
      setProgress(display)
      if (Math.abs(display - target) >= SNAP_THRESHOLD) {
        rafRef.current = requestAnimationFrame(tick)
      } else {
        rafRef.current = null
      }
    }

    const onScroll = () => {
      targetRef.current = getProgress()
      if (rafRef.current == null) {
        rafRef.current = requestAnimationFrame(tick)
      }
    }

    targetRef.current = getProgress()
    displayRef.current = targetRef.current
    setProgress(displayRef.current)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  const easeProgress = 1 - (1 - progress) ** 1.5
  const leftOffset = (1 - easeProgress) * -120
  const rightOffset = (1 - easeProgress) * 120
  const opacity = easeProgress
  const rightContent = typeof right === 'function' ? right(progress) : right

  return (
    <section
      ref={sectionRef}
      id={id}
      className={className}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center">
          <div
            className="will-change-transform"
            style={{
              transform: `translate3d(${leftOffset}%, 0, 0)`,
              opacity,
            }}
          >
            {left}
          </div>
          <div
            className="will-change-transform"
            style={{
              transform: `translate3d(${rightOffset}%, 0, 0)`,
              opacity: rightStaggerMs
                ? Math.max(0, (easeProgress - 0.12) / 0.88)
                : opacity,
            }}
          >
            {rightContent}
          </div>
        </div>
      </div>
    </section>
  )
}
