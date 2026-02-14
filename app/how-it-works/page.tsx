'use client'

import { useRef, useState, useEffect } from 'react'
import TypingEffect from '@/components/TypingEffect'
import { Orbitron, Plus_Jakarta_Sans } from 'next/font/google'
import { motion, useScroll, useTransform, useMotionValueEvent, useMotionValue } from 'framer-motion'
import type { MotionValue } from 'framer-motion'
import Image from 'next/image'
import SectionCTA from '@/components/SectionCTA'

import geminiBg from '../../Gemini_Generated_Image_ytz77cytz77cytz7.png'

const orbitron = Orbitron({ subsets: ['latin'], weight: ['400', '500', '600', '700'] })
const plusJakarta = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700', '800'] })

const PROGRAM_PIN_VH = 8
const CURTAIN_SCROLL_VH = 2.2
const CURTAIN_WHEEL_SENSITIVITY = 0.0004
const STACK_OFFSET_PX = 44
const SLIDE_UP_FROM_PX = 100
const SMOOTH_LERP = 0.1

function smoothstep(t: number): number {
  return t * t * (3 - 2 * t)
}

function getStackState(
  index: number,
  total: number,
  v: number
): { y: number; opacity: number; scale: number; zIndex: number } {
  const t = Math.max(0, Math.min(1, v)) * total
  const currentIndex = Math.min(total - 1, Math.floor(t))
  const enteringSpan = 1.0
  const edge = 0.1

  if (t < index - edge) {
    return { y: SLIDE_UP_FROM_PX, opacity: 0, scale: 0.96, zIndex: index }
  }
  if (t < index + enteringSpan) {
    const local = (t - (index - edge)) / (enteringSpan + edge)
    const eased = smoothstep(Math.max(0, Math.min(1, local)))
    const y = SLIDE_UP_FROM_PX - SLIDE_UP_FROM_PX * eased
    const opacity = eased
    const scale = 0.96 + 0.04 * eased
    return { y, opacity, scale, zIndex: total + index }
  }
  if (currentIndex === index) {
    return { y: 0, opacity: 1, scale: 1, zIndex: total * 2 }
  }
  if (index < currentIndex) {
    const stackedAbove = currentIndex - index
    const y = -stackedAbove * STACK_OFFSET_PX
    const opacity = 0
    const scale = 1 - stackedAbove * 0.02
    return { y, opacity, scale, zIndex: total + index }
  }
  return { y: SLIDE_UP_FROM_PX, opacity: 0, scale: 0.96, zIndex: index }
}

function ProgramCard({
  category,
  index,
  total,
  scrollProgress,
}: {
  category: { title: string; items: string[] }
  index: number
  total: number
  scrollProgress: MotionValue<number>
}) {
  const [bulletsRevealed, setBulletsRevealed] = useState(false)
  useMotionValueEvent(scrollProgress, 'change', (v) => {
    const t = v * total
    if (t > index + 0.4 && !bulletsRevealed) setBulletsRevealed(true)
  })

  const y = useTransform(scrollProgress, (v) => getStackState(index, total, v).y)
  const opacity = useTransform(scrollProgress, (v) => getStackState(index, total, v).opacity)
  const scale = useTransform(scrollProgress, (v) => getStackState(index, total, v).scale)
  const zIndex = useTransform(scrollProgress, (v) => getStackState(index, total, v).zIndex)

  return (
    <div className="absolute left-1/2 top-1/2 w-full -translate-x-1/2 -translate-y-1/2 px-0">
      <motion.div
        className="rounded-2xl border border-white/10 p-0 shadow-[0_0_0_1px_rgba(0,255,255,0.08),0_0_40px_-8px_rgba(0,255,255,0.06),0_8px_32px_-8px_rgba(0,0,0,0.4)]"
        style={{
          opacity,
          scale,
          y,
          zIndex,
          willChange: 'opacity, transform',
        }}
      >
        <div className="rounded-2xl border border-cyan-500/20 p-6 sm:p-7 bg-gray-900">
          <h3 className="text-xl sm:text-2xl font-semibold text-white mb-4 tracking-wide">{category.title}</h3>
          <ul className="grid md:grid-cols-2 gap-2.5">
            {category.items.map((item, itemIndex) => (
              <motion.li
                key={itemIndex}
                className="flex items-start gap-2"
                initial={{ opacity: 0, x: -14 }}
                animate={bulletsRevealed ? { opacity: 1, x: 0 } : { opacity: 0, x: -14 }}
                transition={{ duration: 0.4, delay: itemIndex * 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="text-cyan-400 shrink-0">▸</span>
                <span className="text-gray-300 text-sm sm:text-base">{item}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </motion.div>
    </div>
  )
}

export default function HowItWorks() {
  const aiCurtainScrollRef = useRef<HTMLDivElement>(null)
  const aiCurtainProgressManual = useMotionValue(0)
  const aiDiagLeftX = useTransform(aiCurtainProgressManual, (v) => `-${Number(v) * 100}%`)
  const aiDiagLeftY = useTransform(aiCurtainProgressManual, (v) => `-${Number(v) * 100}%`)
  const aiDiagRightX = useTransform(aiCurtainProgressManual, (v) => `${Number(v) * 100}%`)
  const aiDiagRightY = useTransform(aiCurtainProgressManual, (v) => `${Number(v) * 100}%`)

  useEffect(() => {
    const opts = { passive: false } as AddEventListenerOptions
    const getSectionState = () => {
      const aiLab = aiCurtainScrollRef.current
      const aiLabRect = aiLab?.getBoundingClientRect()
      const vh = window.innerHeight
      return !!aiLabRect && aiLabRect.top <= 100 && aiLabRect.bottom > vh - 100
    }
    const onWheel = (e: WheelEvent) => {
      if (!getSectionState()) return
      const aiProgress = aiCurtainProgressManual.get()
      const d = Math.abs(e.deltaY * CURTAIN_WHEEL_SENSITIVITY)
      if (e.deltaY > 0 && aiProgress < 1) {
        e.preventDefault()
        aiCurtainProgressManual.set(Math.min(1, aiProgress + d))
      } else if (e.deltaY < 0 && aiProgress > 0) {
        e.preventDefault()
        aiCurtainProgressManual.set(Math.max(0, aiProgress - d))
      }
    }
    let touchStartY = 0
    const onTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY
    }
    const onTouchMove = (e: TouchEvent) => {
      if (!getSectionState()) return
      const aiProgress = aiCurtainProgressManual.get()
      const deltaY = touchStartY - e.touches[0].clientY
      touchStartY = e.touches[0].clientY
      if ((deltaY > 0 && aiProgress < 1) || (deltaY < 0 && aiProgress > 0)) {
        e.preventDefault()
        const d = Math.abs(deltaY * CURTAIN_WHEEL_SENSITIVITY)
        aiCurtainProgressManual.set(Math.max(0, Math.min(1, aiProgress + (deltaY > 0 ? d : -d))))
      }
    }
    window.addEventListener('wheel', onWheel, opts)
    window.addEventListener('touchstart', onTouchStart, opts)
    window.addEventListener('touchmove', onTouchMove, opts)
    return () => {
      window.removeEventListener('wheel', onWheel, opts)
      window.removeEventListener('touchstart', onTouchStart, opts)
      window.removeEventListener('touchmove', onTouchMove, opts)
    }
  }, [aiCurtainProgressManual])

  const programSectionRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: programSectionRef,
    offset: ['start start', 'end end'],
  })
  const programProgressRaw = useTransform(scrollYProgress, [0, 1], [0, 1])
  const programProgress = useMotionValue(0)
  const programTargetRef = useRef(0)
  const programRafRef = useRef<number | null>(null)

  useMotionValueEvent(programProgressRaw, 'change', (v) => {
    programTargetRef.current = v
  })

  useEffect(() => {
    const raw = programProgressRaw.get()
    programTargetRef.current = raw
    programProgress.set(raw)

    const tick = () => {
      const target = programTargetRef.current
      const current = programProgress.get()
      const next = current + (target - current) * SMOOTH_LERP
      const snap = Math.abs(next - target) < 0.001 ? target : next
      programProgress.set(snap)
      programRafRef.current = requestAnimationFrame(tick)
    }
    programRafRef.current = requestAnimationFrame(tick)
    return () => {
      if (programRafRef.current != null) cancelAnimationFrame(programRafRef.current)
    }
  }, [programProgress, programProgressRaw])

  const programCategories = [
    {
      title: 'Hormone, metabolic & longevity programs',
      items: [
        'TRT and HRT',
        "Men's and women's health diagnostics",
        'Thyroid and adrenal function',
        'Metabolic and cardiometabolic panels',
        'Weight management and obesity medicine',
        'Longevity, preventive, and performance medicine',
        'Peptide and anti-aging programs',
      ],
    },
    {
      title: 'Sexual health & reproductive care',
      items: [
        'STI / STD testing',
        'Fertility and reproductive health diagnostics',
        'Reproductive endocrinology',
        "Men's fertility testing",
      ],
    },
    {
      title: 'Chronic care & disease management',
      items: [
        'Diabetes and metabolic syndrome',
        'Cardiovascular risk stratification',
        'Renal and hepatic monitoring',
        'Autoimmune and inflammatory conditions',
        'Chronic infection monitoring',
      ],
    },
    {
      title: 'Behavioral health & neurology',
      items: [
        'Psychotropic medication monitoring',
        'Substance use and recovery programs',
        'Neuroendocrine and cognitive health markers',
      ],
    },
    {
      title: 'Employer, payer & population health',
      items: [
        'Preventive screening programs',
        'Risk stratification and early detection',
        'Value-based care and MA support',
        'Occupational and workforce testing',
      ],
    },
    {
      title: 'Specialty & emerging programs',
      items: [
        'Concierge and executive health',
        'Cash-pay clinical programs',
        'Clinical trials and CRO support',
        'Digital health and AI-driven platforms',
      ],
    },
  ]

  return (
    <div className="overflow-visible" style={{ display: 'block' }}>
      {/* Hero Section — Palantir-style: video center, headline bottom-left, vertical strip right */}
      <section className="relative min-h-screen flex overflow-hidden bg-black pt-20 md:pt-24">
        {/* Video background — zoomed like home hero */}
        <div className="hero-video-wrap">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover object-center"
          >
            <source src="/Video_Generation_Request_and_Response.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-black/50" aria-hidden="true" />
        </div>

        {/* Center: large headline (Reference-Lab Scale) */}
        <div className="absolute bottom-0 left-0 right-0 z-10 flex justify-center px-6 sm:px-8 md:px-12 lg:px-16 pb-12 sm:pb-16 md:pb-20">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold text-white tracking-tight text-center whitespace-nowrap uppercase"
            style={{ fontFamily: 'Nakamoto, system-ui, sans-serif', letterSpacing: '-0.02em' }}
          >
            <TypingEffect text="Reference-Lab " speed={60} showCursor={false} />
            <TypingEffect text="Scale." speed={60} delay={1800} showCursor={true} />
          </motion.h1>
        </div>

        {/* Right sidebar: vertical text blocks with pipe separators */}
        <div className="absolute top-0 right-0 bottom-0 z-10 flex flex-col justify-center pr-4 sm:pr-6 md:pr-8 lg:pr-12 py-20">
          <div className="flex flex-col gap-6 text-right">
            <motion.div
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="border-l-2 border-white/40 pl-4 text-white/90 text-xs sm:text-sm font-medium tracking-widest uppercase max-w-[180px] sm:max-w-[220px]"
              style={{ fontFamily: 'Nakamoto, system-ui, sans-serif' }}
            >
              Explore our diagnostic infrastructure
            </motion.div>
            <motion.a
              href="#program-aligned"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="border-l-2 border-white/40 pl-4 text-white/80 text-xs sm:text-sm font-medium tracking-widest uppercase max-w-[180px] sm:max-w-[220px] hover:text-white transition"
              style={{ fontFamily: 'Nakamoto, system-ui, sans-serif' }}
            >
              Scroll to explore
            </motion.a>
            <motion.div
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="border-l-2 border-white/40 pl-4 text-white/70 text-xs sm:text-sm font-medium tracking-widest uppercase max-w-[180px] sm:max-w-[220px] leading-snug"
              style={{ fontFamily: 'Nakamoto, system-ui, sans-serif' }}
            >
              Replace legacy reference labs with AI-driven scale
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="border-l-2 border-white/30 pl-4 text-white/50 text-[10px] sm:text-xs font-medium tracking-widest uppercase max-w-[180px] sm:max-w-[220px] mt-2"
              style={{ fontFamily: 'Nakamoto, system-ui, sans-serif' }}
            >
              © {new Date().getFullYear()} TrumolDX
            </motion.div>
          </div>
        </div>
      </section>

      {/* Program-Aligned — Scroll Track */}
      <div
        id="program-aligned"
        ref={programSectionRef}
        className="program-scroll-track relative overflow-visible"
        style={{
          display: 'block',
          height: `${PROGRAM_PIN_VH * 100}vh`,
          minHeight: `${PROGRAM_PIN_VH * 100}vh`,
        }}
        aria-label="Program-Aligned scroll track"
      >
        <div className={`sticky top-0 h-screen w-full md:block hidden ${orbitron.className}`} style={{ overflow: 'visible', background: 'linear-gradient(180deg, #0a0a0c 0%, #0f1419 50%, #0a0a0c 100%)' }}>
          <div className="h-full flex flex-col max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 overflow-visible">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-2 shrink-0 tracking-tight">
              Program-Aligned Diagnostic Coverage
            </h2>
            <p className="text-lg sm:text-xl text-gray-400 mb-6 shrink-0 tracking-wide font-light">
              Diagnostics configured per program, per workflow, per economic model.
            </p>
            <div className="flex-1 min-h-0 relative overflow-hidden" style={{ minHeight: 320 }}>
              <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[min(420px,60vh)] overflow-visible">
                {programCategories.map((category, catIndex) => (
                  <ProgramCard
                    key={catIndex}
                    category={category}
                    index={catIndex}
                    total={programCategories.length}
                    scrollProgress={programProgress}
                  />
                ))}
              </div>
            </div>
            <div className="mt-4 pt-4 text-center space-y-1 shrink-0 border-t border-white/10">
              <p className="text-base sm:text-lg font-medium text-gray-400 tracking-wide">If a program exists, we can support it.</p>
              <p className="text-base sm:text-lg font-medium text-gray-400 tracking-wide">If it scales, we optimize it.</p>
              <p className="text-base sm:text-lg font-medium text-gray-400 tracking-wide">If your current lab constrains it, we replace that constraint.</p>
            </div>
          </div>
        </div>

        <div className={`md:hidden py-16 ${orbitron.className}`} style={{ background: 'linear-gradient(180deg, #0a0a0c 0%, #0f1419 50%, #0a0a0c 100%)' }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
              Program-Aligned Diagnostic Coverage
            </h2>
            <p className="text-xl text-gray-400 mb-8 font-light tracking-wide">
              Diagnostics configured per program, per workflow, per economic model.
            </p>
            <div className="space-y-6">
              {programCategories.map((category, catIndex) => (
                <motion.div
                  key={catIndex}
                  initial={{ opacity: 0, y: 24, scale: 0.98 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="rounded-2xl border border-cyan-500/20 p-6 bg-white/[0.06] shadow-[0_0_0_1px_rgba(0,255,255,0.08)]"
                  style={{ backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)' }}
                >
                  <h3 className="text-xl font-semibold text-white mb-3 tracking-wide">{category.title}</h3>
                  <ul className="grid gap-2">
                    {category.items.map((item, itemIndex) => (
                      <motion.li
                        key={itemIndex}
                        className="flex items-start gap-2"
                        initial={{ opacity: 0, x: -12 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.35, delay: itemIndex * 0.1, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <span className="text-cyan-400 shrink-0">▸</span>
                        <span className="text-gray-300 text-sm">{item}</span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
            <div className="mt-10 pt-6 text-center space-y-2 border-t border-white/10">
              <p className="text-base font-medium text-gray-400 tracking-wide">If a program exists, we can support it.</p>
              <p className="text-base font-medium text-gray-400 tracking-wide">If it scales, we optimize it.</p>
              <p className="text-base font-medium text-gray-400 tracking-wide">If your current lab constrains it, we replace that constraint.</p>
            </div>
          </div>
        </div>
      </div>

      {/* AI-Driven Molecular Diagnostics */}
      <div
        ref={aiCurtainScrollRef}
        className="relative"
        style={{
          height: `${CURTAIN_SCROLL_VH * 100}vh`,
          minHeight: `${CURTAIN_SCROLL_VH * 100}vh`,
        }}
      >
        <section className={`sticky top-0 min-h-screen flex flex-col justify-center relative py-32 overflow-hidden ${orbitron.className}`}>
          <motion.div
            className="absolute inset-0 z-20 pointer-events-none overflow-hidden"
            aria-hidden
          >
            <motion.div
              className="absolute inset-0 bg-[#050508]"
              style={{
                clipPath: 'polygon(0 0, 100% 0, 0 100%)',
                x: aiDiagLeftX,
                y: aiDiagLeftY,
              }}
            />
            <motion.div
              className="absolute inset-0 bg-[#050508]"
              style={{
                clipPath: 'polygon(100% 0, 100% 100%, 0 100%)',
                x: aiDiagRightX,
                y: aiDiagRightY,
              }}
            />
          </motion.div>
          <div className="absolute inset-0 z-0">
            <Image
              src={geminiBg}
              alt=""
              fill
              className="object-cover"
              sizes="100vw"
              priority={false}
            />
            <div className="absolute inset-0 bg-black/50 z-[1]" aria-hidden />
          </div>
        <motion.div
          className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.06, delayChildren: 0.1 },
            },
          }}
        >
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight"
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
            }}
          >
            AI-Driven Molecular Diagnostics & LDTs
          </motion.h2>
          <motion.p
            className="text-xl text-slate-400 mb-10 max-w-3xl leading-relaxed"
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
            }}
          >
            Our assays and LDTs are designed, validated, and operated using machine-learning systems that continuously optimize:
          </motion.p>

          <div className="grid md:grid-cols-2 gap-6 mb-8 auto-rows-fr">
            {[
              'Assay performance and consistency',
              'Quality control thresholds',
              'Run efficiency and utilization',
              'Error detection before failure',
            ].map((item, index) => (
              <motion.div
                key={index}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
                  },
                }}
                className="group relative rounded-xl p-[1px] bg-transparent hover:bg-gradient-to-b hover:from-cyan-500/30 hover:via-blue-500/20 hover:to-cyan-500/30 transition-all duration-500 h-full min-h-[120px]"
              >
                <div className="rounded-xl bg-white/5 backdrop-blur-xl border border-white/10 p-8 h-full min-h-[104px] flex items-center transition-all duration-500 group-hover:bg-white/[0.07]">
                  <p className="text-slate-400 font-semibold leading-relaxed">{item}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
        </section>
      </div>

      <section className="py-16 lg:py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-center">
          <SectionCTA variant="dark" />
        </div>
      </section>
    </div>
  )
}
