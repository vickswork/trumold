'use client'

import { useRef, useState, useEffect } from 'react'
import Link from 'next/link'
import { Plus_Jakarta_Sans, Inter } from 'next/font/google'
import TypingEffect from '@/components/TypingEffect'
import SplitEntrance from '@/components/SplitEntrance'
import SectionCTA from '@/components/SectionCTA'
import { motion } from 'framer-motion'

const plusJakarta = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700', '800'] })
const inter = Inter({ subsets: ['latin'], weight: ['600', '700', '800'] })

export default function Home() {
  const bentoSectionRef = useRef<HTMLElement>(null)
  const stepperSectionRef = useRef<HTMLElement>(null)
  const trustSectionRef = useRef<HTMLElement>(null)
  const [bentoProgress, setBentoProgress] = useState(0)
  const [headingInView, setHeadingInView] = useState(false)
  const [stepperProgress, setStepperProgress] = useState(0)
  const [trustProgress, setTrustProgress] = useState(0)
  const targetRef = useRef(0)
  const displayRef = useRef(0)
  const rafRef = useRef<number | null>(null)
  const stepperRafRef = useRef<number | null>(null)
  const stepperTargetRef = useRef(0)
  const stepperDisplayRef = useRef(0)
  const trustTargetRef = useRef(0)
  const trustDisplayRef = useRef(0)
  const trustRafRef = useRef<number | null>(null)

  const LERP = 0.09
  const SNAP = 0.002
  const STEPPER_LERP = 0.08
  const STEPPER_SNAP = 0.003
  const TRUST_LERP = 0.08
  const TRUST_SNAP = 0.003

  useEffect(() => {
    const el = bentoSectionRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => setHeadingInView(entry.isIntersecting),
      { rootMargin: '0px 0px -10% 0px', threshold: 0.1 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const el = bentoSectionRef.current
    if (!el) return

    const getTargetProgress = () => {
      const rect = el.getBoundingClientRect()
      const winH = typeof window !== 'undefined' ? window.innerHeight : 800
      const visibleTop = Math.max(rect.top, 0)
      const visibleBottom = Math.min(rect.bottom, winH)
      const visibleHeight = Math.max(0, visibleBottom - visibleTop)
      return rect.height > 0 ? Math.min(1, Math.max(0, visibleHeight / rect.height)) : 0
    }

    const tick = () => {
      const target = targetRef.current
      let display = displayRef.current
      display += (target - display) * LERP
      if (Math.abs(display - target) < SNAP) display = target
      displayRef.current = display
      setBentoProgress(display)
      if (Math.abs(display - target) >= SNAP) {
        rafRef.current = requestAnimationFrame(tick)
      } else {
        rafRef.current = null
      }
    }

    const onScroll = () => {
      targetRef.current = getTargetProgress()
      if (rafRef.current == null) {
        rafRef.current = requestAnimationFrame(tick)
      }
    }

    targetRef.current = getTargetProgress()
    displayRef.current = targetRef.current
    setBentoProgress(displayRef.current)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  useEffect(() => {
    const el = stepperSectionRef.current
    if (!el) return

    const getStepperTarget = () => {
      const rect = el.getBoundingClientRect()
      const winH = typeof window !== 'undefined' ? window.innerHeight : 800
      if (rect.top > winH * 0.8) return 0
      if (rect.top < winH * 0.25) return 1
      return Math.min(1, Math.max(0, 1 - (rect.top - winH * 0.25) / (winH * 0.55)))
    }

    const stepperTick = () => {
      const target = stepperTargetRef.current
      let display = stepperDisplayRef.current
      display += (target - display) * STEPPER_LERP
      if (Math.abs(display - target) < STEPPER_SNAP) display = target
      stepperDisplayRef.current = display
      setStepperProgress(display)
      if (Math.abs(display - target) >= STEPPER_SNAP) {
        stepperRafRef.current = requestAnimationFrame(stepperTick)
      } else {
        stepperRafRef.current = null
      }
    }

    const onStepperScroll = () => {
      stepperTargetRef.current = getStepperTarget()
      if (stepperRafRef.current == null) {
        stepperRafRef.current = requestAnimationFrame(stepperTick)
      }
    }

    stepperTargetRef.current = getStepperTarget()
    stepperDisplayRef.current = stepperTargetRef.current
    setStepperProgress(stepperDisplayRef.current)
    window.addEventListener('scroll', onStepperScroll, { passive: true })
    window.addEventListener('resize', onStepperScroll)
    return () => {
      window.removeEventListener('scroll', onStepperScroll)
      window.removeEventListener('resize', onStepperScroll)
      if (stepperRafRef.current != null) cancelAnimationFrame(stepperRafRef.current)
    }
  }, [])

  useEffect(() => {
    const el = trustSectionRef.current
    if (!el) return

    const getTrustTarget = () => {
      const rect = el.getBoundingClientRect()
      const winH = typeof window !== 'undefined' ? window.innerHeight : 800
      if (rect.top > winH * 0.75) return 0
      if (rect.bottom < winH * 0.25) return 1
      const visible = Math.min(rect.bottom, winH * 0.85) - Math.max(rect.top, winH * 0.25)
      const total = Math.min(rect.height, winH * 0.6)
      return total > 0 ? Math.min(1, Math.max(0, visible / total)) : 0
    }

    const trustTick = () => {
      const target = trustTargetRef.current
      let display = trustDisplayRef.current
      display += (target - display) * TRUST_LERP
      if (Math.abs(display - target) < TRUST_SNAP) display = target
      trustDisplayRef.current = display
      setTrustProgress(display)
      if (Math.abs(display - target) >= TRUST_SNAP) {
        trustRafRef.current = requestAnimationFrame(trustTick)
      } else {
        trustRafRef.current = null
      }
    }

    const onTrustScroll = () => {
      trustTargetRef.current = getTrustTarget()
      if (trustRafRef.current == null) {
        trustRafRef.current = requestAnimationFrame(trustTick)
      }
    }

    trustTargetRef.current = getTrustTarget()
    trustDisplayRef.current = trustTargetRef.current
    setTrustProgress(trustDisplayRef.current)
    window.addEventListener('scroll', onTrustScroll, { passive: true })
    window.addEventListener('resize', onTrustScroll)
    return () => {
      window.removeEventListener('scroll', onTrustScroll)
      window.removeEventListener('resize', onTrustScroll)
      if (trustRafRef.current != null) cancelAnimationFrame(trustRafRef.current)
    }
  }, [])

  return (
    <div>
      {/* Hero Section — Apple-esque premium medical tech */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#050508] pt-16">
        {/* Video background */}
        <div className="hero-video-wrap">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover object-center"
          >
            <source src="/Multiple_Cinematic_Video_Shots_Requested.mp4" type="video/mp4" />
          </video>
          {/* Deep navy/charcoal bokeh + glassmorphism overlay */}
          <div className="hero-overlay-premium" aria-hidden="true" />
        </div>

        {/* Content — generous vertical padding, centered */}
        <div className={`relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full ${inter.className}`}>
          <div className="text-center py-24 sm:py-32 md:py-40 lg:py-48">
            <motion.h1
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="hero-headline-gradient text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight mb-6 sm:mb-8 px-2"
              style={{ letterSpacing: '-0.02em' }}
            >
              Reference-Lab Scale
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="text-lg sm:text-xl md:text-2xl text-white/90 mb-4 sm:mb-6 max-w-2xl mx-auto px-4 font-medium"
              style={{ lineHeight: 1.5 }}
            >
              Faster. Cheaper. Fully customizable.
            </motion.p>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="text-base sm:text-lg text-white/70 mb-10 sm:mb-12 max-w-xl mx-auto px-4"
              style={{ lineHeight: 1.6 }}
            >
              Built for telehealth platforms, clinical networks, payers, and healthcare operators who cannot afford legacy reference-lab constraints.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="px-4"
            >
              <Link
                href="/partner"
                className="inline-block bg-white text-[#0f172a] px-8 sm:px-10 py-4 sm:py-5 rounded-full text-base sm:text-lg font-semibold hover:bg-white/95 transition-all duration-300 shadow-xl hover:shadow-2xl w-full sm:w-auto"
              >
                Request Technical Overview
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Scroll to explore - bottom center, fully visible */}
        <div className="absolute inset-0 z-10 pointer-events-none flex justify-center">
          <motion.a
            href="#replace-legacy"
            className="pointer-events-auto absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-400 hover:text-white transition cursor-pointer px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 0.6 }}
          >
            <span className="text-sm font-medium tracking-widest uppercase whitespace-nowrap">Scroll to explore</span>
            <motion.span
              className="flex flex-col items-center"
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <svg className="w-6 h-6 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </motion.span>
            </motion.a>
        </div>
      </section>

      {/* Replace Legacy Reference Labs - Premium B2B SaaS block */}
      <SplitEntrance
        id="replace-legacy"
        className="py-[120px] sm:py-[140px] md:py-[160px] bg-grid-minimal font-nakamoto"
        rightStaggerMs={200}
        left={
          <div className="text-center md:text-left">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold mb-4 sm:mb-6 text-gradient-slate-blue leading-tight tracking-tight">
              Replace Legacy Reference Labs
            </h2>
            <p className="text-lg sm:text-xl text-gray-700 mb-3 sm:mb-4 leading-relaxed">
              Traditional reference labs are optimized for their own scale — not modern care delivery.
            </p>
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
              They are rigid, slow, expensive, and opaque.
            </p>
          </div>
        }
        right={(scrollProgress) => (
          <div className="text-center md:text-left flex flex-col justify-center min-h-[200px] md:min-h-0 relative md:pl-6">
            {/* Scroll-driven vertical accent bar: height 0% → 100% on scroll */}
            <div
              className="absolute left-0 top-0 w-1 rounded-full bg-blue-500 transition-[height] duration-150 ease-out"
              style={{ height: `${scrollProgress * 100}%` }}
              aria-hidden
            />
            <p className="relative text-xl sm:text-2xl md:text-3xl font-semibold text-gray-900 leading-snug z-10">
              We are built to replace that model.
            </p>
          </div>
        )}
      />

      {/* What We Enable — Bento-style premium SaaS (scroll-linked) */}
      <section
        ref={bentoSectionRef}
        className={`py-16 sm:py-20 md:py-24 bg-midnight-spotlight font-alliance ${plusJakarta.className}`}
        style={
          {
            '--bento-p1': bentoProgress,
            '--bento-p2': Math.max(0, (bentoProgress - 0.12) / 0.88),
            '--bento-p3': Math.max(0, (bentoProgress - 0.24) / 0.76),
            '--bento-p4': Math.max(0, (bentoProgress - 0.36) / 0.64),
          } as React.CSSProperties
        }
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mb-10 sm:mb-12 md:mb-14 text-center px-2 tracking-tight leading-tight transition-opacity duration-500 ease-out" style={{ opacity: headingInView ? 1 : 0 }}>
            What We Enable
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 md:gap-5 mb-10 sm:mb-12 md:mb-14 auto-rows-fr min-h-[280px]">
            {/* Card 1 — left, scroll-linked */}
            <div className="bento-card bento-scroll bento-from-left bento-progress-1 relative flex flex-col items-center justify-center p-8 sm:p-10 md:p-12 overflow-hidden">
              <div className="bento-data-string text-white select-none" aria-hidden>
                {'01001010 10101010 0x1A 0x2B DATA 01101101 '.repeat(20)}
              </div>
              <div className="bento-icon-glass bento-icon-wrap bento-icon-glow relative z-10 mb-5 shrink-0" aria-hidden>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-white/70">
                  <path d="M9 3v6l-4 10h14L15 9V3" />
                  <path d="M9 3h6" />
                </svg>
              </div>
              <h3 className="bento-title font-bold mb-2 tracking-tight relative z-10 text-center">
                Custom assays and panels
              </h3>
              <p className="bento-desc font-normal relative z-10 text-center">
                Aligned to real care pathways
              </p>
            </div>

            {/* Card 2 — right, scroll-linked */}
            <div className="bento-card bento-scroll bento-from-right bento-progress-2 relative flex flex-col items-center justify-center p-8 sm:p-10 md:p-12 overflow-hidden">
              <div className="bento-data-string text-white select-none" aria-hidden>
                {'0x3F 0x7E CLOCK 11001100 '.repeat(25)}
              </div>
              <div className="bento-icon-glass bento-icon-wrap bento-icon-glow relative z-10 mb-5 shrink-0" aria-hidden>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-white/70">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 6v6l4 2" />
                </svg>
              </div>
              <h3 className="bento-title font-bold mb-2 tracking-tight relative z-10 text-center">
                Turnaround times engineered
              </h3>
              <p className="bento-desc font-normal relative z-10 text-center">
                As a constraint, not a hope
              </p>
            </div>

            {/* Card 3 — left, scroll-linked */}
            <div className="bento-card bento-scroll bento-from-left bento-progress-3 relative flex flex-col items-center justify-center p-8 sm:p-10 md:p-12 overflow-hidden">
              <div className="bento-data-string text-white select-none" aria-hidden>
                {'API 0xFF 0x00 PLUG '.repeat(18)}
              </div>
              <div className="bento-icon-glass bento-icon-wrap bento-icon-glow relative z-10 mb-5 shrink-0" aria-hidden>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-white/70">
                  <path d="M12 2v5" />
                  <path d="M8 7h8v8H8z" />
                  <path d="M10 15v3M14 15v3" />
                </svg>
              </div>
              <h3 className="bento-title font-bold mb-2 tracking-tight relative z-10 text-center">
                Integration-first reporting
              </h3>
              <p className="bento-desc font-normal relative z-10 text-center">
                Across portals, APIs, and EHRs
              </p>
            </div>

            {/* Card 4 — right, scroll-linked */}
            <div className="bento-card bento-scroll bento-from-right bento-progress-4 relative flex flex-col items-center justify-center p-8 sm:p-10 md:p-12 overflow-hidden">
              <div className="bento-data-string text-white select-none" aria-hidden>
                {'$ 0x24 USD 10010110 '.repeat(22)}
              </div>
              <div className="bento-icon-glass bento-icon-wrap bento-icon-glow relative z-10 mb-5 shrink-0" aria-hidden>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-white/70">
                  <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
              </div>
              <h3 className="bento-title font-bold mb-2 tracking-tight relative z-10 text-center">
                Transparent, volume-aligned economics
              </h3>
              <p className="bento-desc font-normal relative z-10 text-center">
                No hidden costs or surprises
              </p>
            </div>
          </div>

          <p className="text-center text-base sm:text-lg text-white/70 font-medium px-4 max-w-2xl mx-auto leading-relaxed">
            If diagnostics affect your speed, margins, or patient experience, legacy labs are the bottleneck.
          </p>
        </div>
      </section>

      {/* How It Works — Premium horizontal stepper */}
      <section
        ref={stepperSectionRef}
        className={`relative py-16 sm:py-20 md:py-24 overflow-hidden ${plusJakarta.className}`}
        style={{
          backgroundImage: 'url(/how-it-works-bg.png)',
          backgroundSize: '130%',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        {/* Dark overlay — dims photo for readability */}
        <div className="absolute inset-0 bg-black/65" aria-hidden />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-12 sm:mb-16 text-center px-2">
            How It Works
          </h2>

          <div className="relative">
            {/* Continuous SVG path — draws left to right with scroll */}
            <svg
              className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-2 w-full pointer-events-none"
              viewBox="0 0 1000 100"
              preserveAspectRatio="none"
              aria-hidden
            >
              <path
                d="M 0 50 L 1000 50"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="text-white/60"
                style={{
                  strokeDasharray: 1000,
                  strokeDashoffset: 1000 * (1 - stepperProgress),
                  transition: 'stroke-dashoffset 0.15s cubic-bezier(0.17, 0.55, 0.55, 1)',
                }}
              />
            </svg>

            {/* 5 steps in a single horizontal row */}
            <div className="relative flex flex-col sm:flex-row justify-between items-stretch gap-4 sm:gap-2 md:gap-4 max-w-5xl mx-auto">
              {[
                { label: 'Flexible sample collection', threshold: 0.18 },
                { label: 'Optimized assay execution', threshold: 0.36 },
                { label: 'AI-driven QC', threshold: 0.54 },
                { label: 'Rapid reporting', threshold: 0.72 },
                { label: 'Scalable deployment', threshold: 0.9 },
              ].map((step, i) => (
                <div
                  key={i}
                  className={`stepper-glass flex-1 min-w-0 px-4 sm:px-3 py-4 sm:py-5 text-center ${
                    stepperProgress >= step.threshold ? 'stepper-pop' : 'stepper-hidden'
                  }`}
                >
                  <p className="text-sm sm:text-base font-semibold text-white">{step.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom text — fades in only after last step, staggered */}
          <div className="text-center space-y-2 mt-10 sm:mt-14 px-4">
            <motion.p
              className="text-base sm:text-lg font-semibold text-white"
              initial={false}
              animate={{ opacity: stepperProgress >= 0.95 ? 1 : 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              No shared queues.
            </motion.p>
            <motion.p
              className="text-base sm:text-lg font-semibold text-white"
              initial={false}
              animate={{ opacity: stepperProgress >= 0.95 ? 1 : 0 }}
              transition={{ duration: 0.4, delay: 0.25 }}
            >
              No menu limitations.
            </motion.p>
            <motion.p
              className="text-base sm:text-lg font-semibold text-white"
              initial={false}
              animate={{ opacity: stepperProgress >= 0.95 ? 1 : 0 }}
              transition={{ duration: 0.4, delay: 0.4 }}
            >
              No unnecessary delay.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Trust & Compliance */}
      <section ref={trustSectionRef} className="py-12 sm:py-16 md:py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-8 sm:mb-10 md:mb-12 text-center px-2">
            Trust & Compliance
          </h2>
          
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8 mb-6 sm:mb-8">
            {/* Left card: slides in from left + fades in */}
            <div
              className="bg-white/10 border border-white/10 p-6 sm:p-8 rounded-lg text-center"
              style={{
                opacity: trustProgress,
                transform: `translateX(${(1 - trustProgress) * -100}px)`,
                willChange: 'opacity, transform',
              }}
            >
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">CLIA-certified operations</h3>
              <p className="text-sm sm:text-base text-gray-300">Fully compliant laboratory operations</p>
            </div>
            
            {/* Middle card: stays in place */}
            <div className="bg-white/10 border border-white/10 p-6 sm:p-8 rounded-lg text-center">
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">Validation-driven workflows</h3>
              <p className="text-sm sm:text-base text-gray-300">Rigorous quality assurance processes</p>
            </div>
            
            {/* Right card: slides in from right + fades in */}
            <div
              className="bg-white/10 border border-white/10 p-6 sm:p-8 rounded-lg text-center sm:col-span-2 md:col-span-1"
              style={{
                opacity: trustProgress,
                transform: `translateX(${(1 - trustProgress) * 100}px)`,
                willChange: 'opacity, transform',
              }}
            >
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">HIPAA-aligned data handling</h3>
              <p className="text-sm sm:text-base text-gray-300">Secure and compliant data management</p>
            </div>
          </div>
          
          <p className="text-center text-base sm:text-lg text-gray-200 mb-3 sm:mb-4 px-4">
            Built for regulated environments — without regulatory theater.
          </p>
          <p className="text-center text-sm sm:text-base text-gray-400 px-4">
            Currently operating partner workflows across multiple clinical programs with sustained high-volume throughput.
          </p>
          <SectionCTA variant="dark" />
        </div>
      </section>
    </div>
  )
}
