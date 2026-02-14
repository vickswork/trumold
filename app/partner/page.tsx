'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import SectionCTA from '@/components/SectionCTA'
import { Orbitron } from 'next/font/google'

const orbitron = Orbitron({ subsets: ['latin'], weight: ['400', '500', '600', '700'] })

export default function Partner() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    role: '',
    message: '',
    partnershipType: '',
  })

  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 5000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const partnerTypes = [
    'Telehealth and care-enablement platforms',
    'Clinical providers and networks',
    'Digital health, diagnostics, and life sciences companies',
    'Health systems, employers, and public health organizations',
    'Payers and risk-bearing entities',
    'Labs, hospitals, insurers, pharma, MSOs, AI platforms, employers, and government programs',
  ]

  const partnershipFeatures = [
    'Custom assays and panels',
    'Volume-based pricing and optimization',
    'White-label or embedded lab services',
    'Dedicated workflows and integrations',
  ]

  const expectations = [
    'Technical review',
    'Workflow and volume assessment',
    'Validation and onboarding plan',
  ]

  const formInputClasses = 'w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 transition-all'

  return (
    <div className={`pt-16 bg-black ${orbitron.className}`}>
      {/* Hero Section */}
      <section className="relative py-32 flex items-center justify-center bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-white mb-4 sm:mb-6 tracking-tight uppercase"
          >
            Get Started
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl sm:text-2xl md:text-3xl text-slate-400 max-w-4xl mx-auto leading-relaxed"
          >
            Enterprise Partnerships Only
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-base sm:text-lg md:text-xl text-slate-500 mt-4 max-w-3xl mx-auto leading-relaxed"
          >
            We work with organizations that require diagnostic infrastructure — not off-the-shelf testing.
          </motion.p>
        </div>
      </section>

      {/* Who We Partner With */}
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
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-10 text-center tracking-tight"
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
            }}
          >
            Who We Partner With
          </motion.h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr">
            {partnerTypes.map((type, index) => (
              <motion.div
                key={index}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
                }}
                className="group relative rounded-xl p-[1px] bg-transparent hover:bg-gradient-to-b hover:from-cyan-500/30 hover:via-blue-500/20 hover:to-cyan-500/30 transition-all duration-500 h-full min-h-[100px]"
              >
                <div className="rounded-xl bg-white/5 backdrop-blur-xl border border-white/10 p-6 h-full flex items-center transition-all duration-500 group-hover:bg-white/[0.07]">
                  <p className="text-slate-400 font-medium leading-relaxed">{type}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* What Partnership Looks Like */}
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
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-10 text-center tracking-tight"
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
            }}
          >
            What Partnership Looks Like
          </motion.h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-fr">
            {partnershipFeatures.map((feature, index) => (
              <motion.div
                key={index}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
                }}
                className="group relative rounded-xl p-[1px] bg-transparent hover:bg-gradient-to-b hover:from-cyan-500/30 hover:via-blue-500/20 hover:to-cyan-500/30 transition-all duration-500 h-full min-h-[120px]"
              >
                <div className="rounded-xl bg-white/5 backdrop-blur-xl border border-white/10 p-8 h-full min-h-[104px] flex items-center transition-all duration-500 group-hover:bg-white/[0.07]">
                  <p className="text-slate-400 font-semibold leading-relaxed">{feature}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* What to Expect */}
      <section className="py-32 bg-black">
        <motion.div
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
          }}
        >
          <motion.h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-12 text-center tracking-tight"
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
            }}
          >
            What to Expect After Contact
          </motion.h2>
          <div className="grid sm:grid-cols-3 gap-8">
            {expectations.map((expectation, index) => (
              <motion.div
                key={index}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
                }}
                className="group relative rounded-xl p-[1px] bg-transparent hover:bg-gradient-to-b hover:from-cyan-500/30 hover:via-blue-500/20 hover:to-cyan-500/30 transition-all duration-500"
              >
                <div className="rounded-xl bg-white/5 backdrop-blur-xl border border-white/10 p-8 text-center transition-all duration-500 group-hover:bg-white/[0.07]">
                  <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-4 border border-white/10">
                    <span className="text-2xl font-bold text-cyan-400">{index + 1}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white tracking-tight">{expectation}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Contact Form */}
      <section id="contact" className="py-32 bg-black">
        <motion.div
          className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
          }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 text-center tracking-tight">
            Get Started
          </h2>
          <p className="text-xl text-slate-400 mb-10 text-center leading-relaxed">
            Minimal form. No tire-kickers.
          </p>

          {submitted && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="rounded-xl bg-white/5 backdrop-blur-xl border border-cyan-500/30 text-cyan-400 p-4 mb-6"
            >
              Thank you for your interest. We&apos;ll be in touch soon.
            </motion.div>
          )}

          <div className="group relative rounded-xl p-[1px] bg-transparent hover:bg-gradient-to-b hover:from-cyan-500/20 hover:via-blue-500/10 hover:to-cyan-500/20 transition-all duration-500">
            <form onSubmit={handleSubmit} className="rounded-xl bg-white/5 backdrop-blur-xl border border-white/10 p-8 space-y-6 transition-all duration-500 group-hover:bg-white/[0.07]">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-400 mb-2">
                  Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className={formInputClasses}
                  placeholder="Your name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-400 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className={formInputClasses}
                  placeholder="you@organization.com"
                />
              </div>

              <div>
                <label htmlFor="organization" className="block text-sm font-medium text-slate-400 mb-2">
                  Organization *
                </label>
                <input
                  type="text"
                  id="organization"
                  name="organization"
                  required
                  value={formData.organization}
                  onChange={handleChange}
                  className={formInputClasses}
                  placeholder="Organization name"
                />
              </div>

              <div>
                <label htmlFor="role" className="block text-sm font-medium text-slate-400 mb-2">
                  Role *
                </label>
                <input
                  type="text"
                  id="role"
                  name="role"
                  required
                  value={formData.role}
                  onChange={handleChange}
                  className={formInputClasses}
                  placeholder="Your role"
                />
              </div>

              <div>
                <label htmlFor="partnershipType" className="block text-sm font-medium text-slate-400 mb-2">
                  I&apos;m interested in:
                </label>
                <select
                  id="partnershipType"
                  name="partnershipType"
                  value={formData.partnershipType}
                  onChange={handleChange}
                  className={`${formInputClasses} cursor-pointer`}
                >
                  <option value="" className="bg-gray-900 text-white">Select an option</option>
                  <option value="partnership" className="bg-gray-900 text-white">Partnership Discussion</option>
                  <option value="technical" className="bg-gray-900 text-white">Technical Overview</option>
                  <option value="both" className="bg-gray-900 text-white">Both</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-400 mb-2">
                  Message (Optional)
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className={`${formInputClasses} resize-none`}
                  placeholder="Tell us about your needs..."
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <button
                  type="submit"
                  className="flex-1 bg-white/10 hover:bg-white/20 border border-white/10 text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all duration-300 hover:border-cyan-500/30"
                >
                  Request Partnership Discussion
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, partnershipType: 'technical' })}
                  className="flex-1 bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/30 text-cyan-400 px-8 py-4 rounded-xl text-lg font-semibold transition-all duration-300"
                >
                  Request Technical Overview
                </button>
              </div>
            </form>
          </div>
        </motion.div>
      </section>

      {/* End of page CTA */}
      <section className="py-16 lg:py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-center">
          <SectionCTA variant="dark" href="#contact" label="Get in touch" />
        </div>
      </section>
    </div>
  )
}
