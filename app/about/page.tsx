'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { Orbitron } from 'next/font/google'

const orbitron = Orbitron({ subsets: ['latin'], weight: ['400', '500', '600', '700'] })

const team = [
  { name: 'Leadership', role: 'Executive Team', slug: 'leadership', initials: 'LX' },
  { name: 'Lab Operations', role: 'CLIA-Certified Operations', slug: 'lab-operations', initials: 'LO' },
  { name: 'Clinical & Validation', role: 'Clinical Rigor & Outcomes', slug: 'clinical', initials: 'CV' },
  { name: 'Systems & Technology', role: 'Infrastructure & Integration', slug: 'technology', initials: 'ST' },
  { name: 'Partner Success', role: 'Enterprise Partnerships', slug: 'partner-success', initials: 'PS' },
  { name: 'Regulatory & Compliance', role: 'Quality & Regulatory Affairs', slug: 'regulatory', initials: 'RC' },
]

export default function About() {
  return (
    <div className={`pt-16 bg-black ${orbitron.className}`}>
      {/* Hero — futuristic: content left, image right, cyan accent */}
      <section className="relative flex min-h-[70vh] flex-col lg:flex-row lg:min-h-[85vh] overflow-hidden">
        {/* Subtle grid overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.03)_1px,transparent_1px)] bg-[size:64px_64px] pointer-events-none z-0" />
        <div className="relative z-10 flex flex-1 items-end lg:items-center">
          <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="inline-block text-cyan-400/90 text-xs sm:text-sm font-semibold tracking-[0.35em] uppercase mb-4"
            >
              Team
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-white tracking-tight uppercase"
            >
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-cyan-200/90">
                Our team
              </span>
            </motion.h1>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-6 h-px w-24 bg-gradient-to-r from-cyan-400/80 to-transparent origin-left"
            />
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 text-lg sm:text-xl md:text-2xl text-slate-400 max-w-xl tracking-wide"
            >
              Built for modern healthcare operators.
            </motion.p>
          </div>
        </div>
        <div className="relative flex-1 min-h-[40vh] lg:min-h-0 lg:absolute lg:inset-y-0 lg:right-0 lg:w-[55%]">
          <div className="absolute inset-0 bg-gradient-to-l from-black via-black/70 to-transparent z-[1]" />
          <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-l from-cyan-950/20 via-transparent to-transparent z-[1]" />
          <Image
            src="/how-it-works-bg.png"
            alt=""
            fill
            className="object-cover object-center"
            priority
            sizes="(max-width: 1024px) 100vw, 55vw"
          />
        </div>
      </section>

      {/* Profiles grid — futuristic cards with cyan glow */}
      <section className="relative bg-black py-16 lg:py-24">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.02)_1px,transparent_1px)] bg-[size:48px_48px] pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {team.map((member, index) => (
              <motion.article
                key={member.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="group"
              >
                <Link href={`/about#${member.slug}`} className="block">
                  <div className="aspect-square w-full overflow-hidden rounded-lg mb-5 border border-white/10 bg-white/[0.02] transition-all duration-300 group-hover:border-cyan-400/40 group-hover:shadow-[0_0_30px_-5px_rgba(6,182,212,0.15)] group-hover:bg-white/[0.04]">
                    <div className="flex h-full w-full items-center justify-center text-4xl font-bold tracking-widest text-white/30 transition-colors duration-300 group-hover:text-cyan-400/70">
                      {member.initials}
                    </div>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-1 uppercase">
                    {member.name}
                  </h3>
                  <p className="text-slate-400 text-sm sm:text-base mb-4 tracking-wide">
                    {member.role}
                  </p>
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-950/30 text-cyan-400/90 transition-all duration-300 group-hover:border-cyan-400 group-hover:bg-cyan-500/20 group-hover:shadow-[0_0_20px_-2px_rgba(6,182,212,0.4)]">
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Stay connected / CTA — futuristic cyan accent */}
      <section className="relative border-t border-white/5 bg-gradient-to-b from-black to-slate-950/80 py-16 lg:py-24">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.03)_1px,transparent_1px)] bg-[size:64px_64px] pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <span className="inline-block text-cyan-400/80 text-xs font-semibold tracking-[0.3em] uppercase mb-3">
              Connect
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-4 uppercase">
              Stay connected
            </h2>
            <p className="text-slate-400 text-lg tracking-wide">
              Get started with enterprise-grade diagnostic infrastructure. Built for regulated environments — without regulatory theater.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Link
              href="/partner"
              className="inline-flex items-center gap-2 rounded-full border-2 border-cyan-400/60 bg-cyan-500/10 px-8 py-4 text-base font-semibold text-cyan-300 hover:border-cyan-400 hover:bg-cyan-500/20 hover:shadow-[0_0_30px_-5px_rgba(6,182,212,0.25)] transition-all duration-300"
            >
              Get started
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
