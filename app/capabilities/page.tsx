'use client'

import { useRef } from 'react'
import { motion, useTransform, useScroll } from 'framer-motion'
import Image from 'next/image'
import TypingEffect from '@/components/TypingEffect'
import SectionCTA from '@/components/SectionCTA'
import { Orbitron, Plus_Jakarta_Sans } from 'next/font/google'

const orbitron = Orbitron({ subsets: ['latin'], weight: ['400', '500', '600', '700'] })
const plusJakarta = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700', '800'] })
const STICKY_SCROLL_VH = 4

export default function Capabilities() {
  const mainScrollRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: mainScrollRef,
    offset: ['start end', 'end start'],
  })
  const stepsTranslateY = useTransform(scrollYProgress, [0.12, 0.92], ['0%', '-75%'])

  const steps = [
    {
      title: 'Intake & Specimen Logistics',
      description: 'Flexible collection models — including finger-prick, mail-order kits, and on-site workflows.',
      icon: '▸',
    },
    {
      title: 'Assay Execution & QC',
      description: 'AI-monitored runs with continuous quality optimization.',
      icon: '▸',
    },
    {
      title: 'Validation & Compliance Alignment',
      description: 'Validation-first deployment with regulatory alignment built in.',
      icon: '▸',
    },
    {
      title: 'Reporting & Data Delivery',
      description: 'Portal, API, EHR, or flat file — configured to your systems.',
      icon: '▸',
    },
    {
      title: 'Scaling & Cost Optimization',
      description: 'Volume increases reduce cost and improve performance by design.',
      icon: '▸',
    },
  ]

  const referenceLabCoverage = [
    'Molecular diagnostics & genetics',
    'Clinical chemistry',
    'Hematology & coagulation',
    'Immunology & serology',
    'Infectious disease testing',
    'Toxicology & therapeutic drug monitoring',
    'Oncology & precision medicine',
    'Specialty and esoteric diagnostics',
    'Custom LDTs and partner-specific panels',
  ]

  const integrations = [
    { title: 'API Integration', desc: 'RESTful APIs for real-time data exchange and seamless system connectivity.', icon: '▸' },
    { title: 'EHR Integration', desc: 'Direct integration with major EHR systems for streamlined workflows.', icon: '▸' },
    { title: 'Portal Access', desc: 'Secure web portals for results access and management.', icon: '▸' },
  ]

  return (
    <div className={`bg-black ${orbitron.className}`}>
      {/* Hero — same layout as How It Works: video, headline at bottom, right sidebar */}
      <section className="relative min-h-screen flex overflow-hidden bg-black pt-20 md:pt-24">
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
          <div className="absolute inset-0 bg-black/50" aria-hidden="true" />
        </div>

        {/* Center: large headline at bottom — same style as How It Works */}
        <div className="absolute bottom-0 left-0 right-0 z-10 flex justify-center px-6 sm:px-8 md:px-12 lg:px-16 pb-12 sm:pb-16 md:pb-20">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold text-white tracking-tight text-center whitespace-nowrap uppercase"
            style={{ fontFamily: 'Nakamoto, system-ui, sans-serif', letterSpacing: '-0.02em' }}
          >
            <TypingEffect text="Capabilities." speed={60} showCursor={true} />
          </motion.h1>
        </div>

        {/* Right sidebar: vertical text blocks — same as How It Works */}
        <div className="absolute top-0 right-0 bottom-0 z-10 flex flex-col justify-center pr-4 sm:pr-6 md:pr-8 lg:pr-12 py-20">
          <div className="flex flex-col gap-6 text-right">
            <motion.div
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="border-l-2 border-white/40 pl-4 text-white/90 text-xs sm:text-sm font-medium tracking-widest uppercase max-w-[180px] sm:max-w-[220px]"
              style={{ fontFamily: 'Nakamoto, system-ui, sans-serif' }}
            >
              Explore our capabilities
            </motion.div>
            <motion.a
              href="#reference-lab-coverage"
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
              How it works, integration, and reference lab coverage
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

      {/* Capabilities — Same design as How It Works: dark theme, split layout, no curtain */}
      <div
        ref={mainScrollRef}
        className="relative"
        style={{
          height: `${STICKY_SCROLL_VH * 100}vh`,
          minHeight: `${STICKY_SCROLL_VH * 100}vh`,
        }}
      >
        <section
          className="sticky top-0 min-h-screen w-full overflow-hidden"
          style={{ background: 'linear-gradient(180deg, #0a0a0c 0%, #0f1419 50%, #0a0a0c 100%)' }}
        >
          {/* Split layout: Left = How it works, Right = scrolling steps (desktop) — same as How It Works */}
          <div className="relative z-10 hidden md:flex min-h-screen w-full">
            {/* Left — How it works + tagline (sticky) — dark theme */}
            <div className="w-[38%] lg:w-[40%] flex-shrink-0 flex flex-col items-end justify-center gap-6 pr-12 lg:pr-16 xl:pr-24">
              <h2 className="text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-bold text-white tracking-tight leading-tight text-right max-w-md">
                How it works
              </h2>
              <p className="text-xl lg:text-2xl text-gray-400 leading-relaxed text-right max-w-md">
                Designed to Replace Send-Outs — Not Add Another Vendor
              </p>
            </div>

            {/* Right — Steps scrolling down — dark cards like How It Works */}
            <div className="flex-1 min-w-0 overflow-hidden pl-8 pr-12 lg:pl-12 lg:pr-24 flex flex-col">
              <motion.div
                className="space-y-10 md:space-y-14 pt-[12vh] pb-[15vh]"
                style={{ y: stepsTranslateY }}
              >
                {steps.map((step, index) => (
                  <div
                    key={index}
                    className="group relative rounded-xl p-[1px] bg-transparent hover:bg-gradient-to-b hover:from-cyan-500/30 hover:via-blue-500/20 hover:to-cyan-500/30 transition-all duration-500"
                  >
                    <div className="rounded-xl bg-white/5 backdrop-blur-xl border border-white/10 p-6 md:p-8 transition-all duration-500 group-hover:bg-white/[0.07]">
                      <div className="flex items-start gap-4">
                        <span className="text-2xl font-bold text-cyan-400 shrink-0">0{index + 1}</span>
                        <div>
                          <h3 className="text-xl md:text-2xl font-bold text-white mb-2 tracking-tight">
                            {step.title}
                          </h3>
                          <p className="text-slate-400 text-base md:text-lg leading-relaxed">
                            {step.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>

          {/* Mobile: stacked layout — dark theme */}
          <div className="md:hidden relative z-10 flex flex-col min-h-screen py-16 px-6">
            <div className="mb-12">
              <h2 className="text-4xl font-bold text-white tracking-tight mb-4">
                How it works
              </h2>
              <p className="text-lg text-gray-400 leading-relaxed">
                Designed to Replace Send-Outs — Not Add Another Vendor
              </p>
            </div>
            <motion.div
              className="space-y-8"
              style={{ y: stepsTranslateY }}
            >
              {steps.map((step, index) => (
                <div
                  key={index}
                  className="group relative rounded-xl p-[1px] bg-transparent hover:bg-gradient-to-b hover:from-cyan-500/30 hover:via-blue-500/20 hover:to-cyan-500/30 transition-all duration-500"
                >
                  <div className="rounded-xl bg-white/5 backdrop-blur-xl border border-white/10 p-6 transition-all duration-500 group-hover:bg-white/[0.07]">
                    <div className="flex items-start gap-4">
                      <span className="text-xl font-bold text-cyan-400 shrink-0">0{index + 1}</span>
                      <div>
                        <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                        <p className="text-slate-400 text-sm leading-relaxed">{step.description}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </section>
      </div>

      {/* Reference lab coverage */}
      <section
        id="reference-lab-coverage"
        className={`py-32 bg-black ${orbitron.className}`}
      >
        <motion.div
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.06, delayChildren: 0 } },
          }}
        >
          <motion.h2
            className={`${plusJakarta.className} text-[44px] sm:text-[52px] md:text-[60px] lg:text-[68px] font-bold text-white mb-3 sm:mb-4 px-2 tracking-tight text-center leading-tight`}
            variants={{
              hidden: { opacity: 0, letterSpacing: '0.12em' },
              visible: {
                opacity: 1,
                letterSpacing: '-0.02em',
                transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
              },
            }}
          >
            Reference lab coverage
          </motion.h2>
          <motion.p
            className="text-lg sm:text-xl text-slate-400 mb-10 sm:mb-12 md:mb-14 px-2 leading-relaxed text-center"
            variants={{
              hidden: { opacity: 0, y: 12 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
              },
            }}
          >
            Comprehensive diagnostic capability designed to eliminate send-outs
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 auto-rows-fr">
            {referenceLabCoverage.map((item, index) => (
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
                className="group relative rounded-xl p-[1px] bg-transparent hover:bg-gradient-to-b hover:from-cyan-500/30 hover:via-blue-500/20 hover:to-cyan-500/30 transition-all duration-500 h-full min-h-[160px]"
              >
                <div className="rounded-xl border border-white/10 p-8 h-full min-h-[144px] flex items-center justify-center transition-all duration-500 group-hover:bg-white/[0.07] overflow-hidden relative">
                  {index === 0 ? (
                    <>
                      <Image
                        src="/molecular-diagnostics-genetics.png"
                        alt="Molecular diagnostics and genetics laboratory"
                        fill
                        className="object-cover opacity-40 group-hover:opacity-50 transition-opacity duration-500"
                      />
                      <div className="absolute inset-0 bg-black/60" aria-hidden />
                      <p className="relative z-10 text-slate-200 text-[15px] sm:text-base leading-relaxed font-medium text-center">
                        {item}
                      </p>
                    </>
                  ) : index === 1 ? (
                    <>
                      <Image
                        src="/clinical-chemistry.png"
                        alt="Laboratory analysis of blood chemistry markers"
                        fill
                        className="object-cover opacity-40 group-hover:opacity-50 transition-opacity duration-500"
                      />
                      <div className="absolute inset-0 bg-black/60" aria-hidden />
                      <p className="relative z-10 text-slate-200 text-[15px] sm:text-base leading-relaxed font-medium text-center">
                        {item}
                      </p>
                    </>
                  ) : index === 2 ? (
                    <>
                      <Image
                        src="/hematology-coagulation.png"
                        alt="Blood analysis in a laboratory setting"
                        fill
                        className="object-cover opacity-40 group-hover:opacity-50 transition-opacity duration-500"
                      />
                      <div className="absolute inset-0 bg-black/60" aria-hidden />
                      <p className="relative z-10 text-slate-200 text-[15px] sm:text-base leading-relaxed font-medium text-center">
                        {item}
                      </p>
                    </>
                  ) : index === 3 ? (
                    <>
                      <Image
                        src="/immunology-serology.png"
                        alt="Immunology testing and serology analysis"
                        fill
                        className="object-cover opacity-40 group-hover:opacity-50 transition-opacity duration-500"
                      />
                      <div className="absolute inset-0 bg-black/60" aria-hidden />
                      <p className="relative z-10 text-slate-200 text-[15px] sm:text-base leading-relaxed font-medium text-center">
                        {item}
                      </p>
                    </>
                  ) : index === 4 ? (
                    <>
                      <Image
                        src="/infectious-disease-testing.png"
                        alt="Infectious disease testing"
                        fill
                        className="object-cover opacity-40 group-hover:opacity-50 transition-opacity duration-500"
                      />
                      <div className="absolute inset-0 bg-black/60" aria-hidden />
                      <p className="relative z-10 text-slate-200 text-[15px] sm:text-base leading-relaxed font-medium text-center">
                        {item}
                      </p>
                    </>
                  ) : (
                    <>
                      <Image
                        src="/toxicology-therapeutic-drug-monitoring.png"
                        alt={item}
                        fill
                        className="object-cover opacity-40 group-hover:opacity-50 transition-opacity duration-500"
                      />
                      <div className="absolute inset-0 bg-black/60" aria-hidden />
                      <p className="relative z-10 text-slate-200 text-[15px] sm:text-base leading-relaxed font-medium text-center">
                        {item}
                      </p>
                    </>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Key Message */}
      <section className="py-32 bg-black">
        <motion.div
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
          }}
        >
          <div className="group relative rounded-xl p-[1px] bg-transparent hover:bg-gradient-to-b hover:from-cyan-500/30 hover:via-blue-500/20 hover:to-cyan-500/30 transition-all duration-500 max-w-4xl mx-auto">
            <div className="rounded-xl bg-white/5 backdrop-blur-xl border border-white/10 p-12 text-center transition-all duration-500 group-hover:bg-white/[0.07]">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 tracking-tight">
                This is how diagnostics scale without slowing down.
              </h2>
              <p className="text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
                Every step is optimized for speed, accuracy, and scalability. No bottlenecks. No delays. Just results that move at the pace of modern healthcare.
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Integration Flow */}
      <section className="py-32 bg-black">
        <motion.div
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
          }}
        >
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-white mb-12 text-center tracking-tight"
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
            }}
          >
            Seamless Integration
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-6 auto-rows-fr">
            {integrations.map((item, index) => (
              <motion.div
                key={index}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
                }}
                className="group relative rounded-xl p-[1px] bg-transparent hover:bg-gradient-to-b hover:from-cyan-500/30 hover:via-blue-500/20 hover:to-cyan-500/30 transition-all duration-500 h-full min-h-[180px]"
              >
                <div className="rounded-xl bg-white/5 backdrop-blur-xl border border-white/10 p-8 h-full min-h-[164px] flex flex-col justify-center text-center transition-all duration-500 group-hover:bg-white/[0.07]">
                  <h3 className="text-2xl font-bold text-white mb-4 tracking-tight">{item.title}</h3>
                  <p className="text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* End of page CTA */}
      <section className="py-16 lg:py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-center">
          <SectionCTA variant="dark" />
        </div>
      </section>
    </div>
  )
}
