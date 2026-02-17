'use client'

import { useState } from 'react'
import { Plus_Jakarta_Sans } from 'next/font/google'

const plusJakarta = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700', '800'] })

type Section = {
  id: string
  icon: string
  title: string
  bullets: string[]
}

const sections: Section[] = [
  {
    id: 'frontline-clinical-care',
    icon: '🏥',
    title: 'Frontline Clinical Care',
    bullets: [
      'Primary Care (PCP) & Internal Medicine: Moving high-complexity diagnostics (Lipids, CBC, CMP) in-house to capture revenue lost to 3rd-party labs.',
      'Urgent Care & Walk-in Clinics: "Instant PCR-Grade" results for Flu, Strep, RSV, and COVID in < 2 minutes to maximize throughput.',
      'Retail Health & Pharmacy Clinics: Enabling "Test-to-Treat" protocols at the counter (CVS/Walgreens model) without the wait.',
      'Telehealth & Virtual Care: Closing the care loop with validated, instant home-diagnostics during live video consults.',
      'Mobile Phlebotomy & Visiting Nurses: "Lab-in-a-Bag" capability for home-bound patients to prevent sample degradation.',
      'Rural Health Clinics (RHCs): Bringing Tier-1 medical diagnostics to remote populations without complex shipping logistics.',
      'Student Health Services (K-12 & University): Rapid infectious disease screening to keep campuses open and safe.',
    ],
  },
  {
    id: 'specialty-care',
    icon: '🩺',
    title: 'Specialty Care',
    bullets: [
      'Cardiology: Instant quantification of Troponin (Heart Attack), CK-MB, and BNP (Heart Failure) at the bedside.',
      'Oncology & Hematology: Label-free monitoring of tumor markers and chemotherapy toxicity in their Native State.',
      'Endocrinology: High-frequency tracking of HBA1c, Insulin, and Cortisol via painless finger-pricks.',
      'Gastroenterology (GI): Rapid stool analysis for C. diff, H. pylori, and inflammatory markers (Calprotectin).',
      'Nephrology & Dialysis: Real-time monitoring of Kidney Function (BUN, Creatinine) and Electrolytes during treatment.',
      'Neurology: Monitoring therapeutic drug levels (Anti-epileptics) and biomarkers for neuro-inflammation.',
      'Pulmonology: Instant analysis of arterial blood gases (ABG) and respiratory pathogens.',
      'Urology: Screening for PSA (Prostate), kidney stones, and urinary tract infections (UTI) instantly.',
      'Dermatology: Systemic monitoring for patients on biologicals (e.g., Accutane liver enzymes).',
      'Ophthalmology: Screening for diabetic retinopathy risk factors (A1C) during routine eye exams.',
      'Rheumatology & Autoimmune: Rapid ANA and CRP testing to monitor flare-ups and treatment efficacy.',
      'Allergy & Immunology: Rapid IgE quantification for allergen sensitivity profiling.',
      'Infectious Disease Specialists: Multiplex panels for HIV, Hep C, and exotic pathogens without the wait.',
    ],
  },
  {
    id: 'vulnerable-populations',
    icon: '🧒',
    title: 'Vulnerable & Special Populations',
    bullets: [
      'Pediatrics & Neonatal (NICU): Eliminating needle trauma for children and infants with 0.1 mL micro-samples.',
      'Geriatrics & Nursing Homes (SNF): Bedside diagnostics eliminating the risk and cost of fragile patient transport.',
      'Obstetrics & Gynecology (OB/GYN): Prenatal screening and rapid STI panels without the "wait and worry" gap.',
      'Fertility (REI) & IVF: Precision timing for Ovulation (LH), Ovarian Reserve (AMH), and Pregnancy (HCG).',
    ],
  },
  {
    id: 'critical-emergency-care',
    icon: '🚑',
    title: 'Critical, Surgical & Emergency Care',
    bullets: [
      'Emergency Medicine (ER/Trauma): Instant blood typing and toxicology for unconscious patients where seconds matter.',
      'Ambulatory Surgical Centers (ASC): Pre-operative clearance (CBC, BMP, Coags) to prevent day-of cancellations.',
      'Intensive Care Units (ICU): Bedside monitoring of sepsis markers (Lactate, Procalcitonin) without central lab delays.',
      'Transplant Medicine: Real-time monitoring of organ rejection markers and immunosuppressant levels.',
      'Anesthesiology: Rapid pre-induction testing for potassium and clotting factors.',
      'Oral Surgery & Dentistry: Pre-procedure screening for bleeding disorders (PT/INR) and infectious status.',
    ],
  },
  {
    id: 'mental-health-wellness',
    icon: '🧠',
    title: 'Mental Health & Wellness',
    bullets: [
      'Psychiatry & Mental Health: Monitoring medication compliance (Lithium, etc.) and biomarkers.',
      'Addiction Medicine & Rehab: Real-time urine/oral fluid toxicology to prevent overdose and ensure safety.',
      'Pain Management: Urine and oral fluid toxicology to ensure compliance with opioid contracts.',
      'Sleep Medicine: Correlating cortisol and stress biomarkers with sleep study data.',
      'Weight Loss (Bariatric) Clinics: Monitoring malnutrition markers and muscle wasting during rapid GLP-1 weight loss.',
    ],
  },
  {
    id: 'institutional-industrial',
    icon: '🏢',
    title: 'Institutional, Industrial & Occupational',
    bullets: [
      'Correctional Health (Prisons): Secure, on-site infectious disease (HIV/Hep C) and drug testing without transport risks.',
      'Military & Defense Health: Field-deployable diagnostics for troop readiness and biological threat detection.',
      'Occupational Health (OSHA): Monitoring for heavy metal exposure (Lead, Mercury) and respiratory health biomarkers.',
      'Aviation & Transportation (DOT): FAA/DOT-compliant health screenings for pilots and drivers.',
      'Maritime & Cruise Health: Shipboard clinics managing outbreaks (Norovirus, Flu) at sea.',
      'Corporate Wellness: On-site biometric screening (Cholesterol, Glucose) for employee health programs.',
      'Sports Medicine (Pro/College): Optimizing recovery with inflammatory markers (IL-6) and hydration status.',
    ],
  },
  {
    id: 'life-sciences-research',
    icon: '🔬',
    title: 'Life Sciences & Research (The Edge)',
    bullets: [
      'Bio-Pharma Clinical Trials: Lowering trial costs by 15–25% with decentralized, label-free biomarker data.',
      'Contract Research Organizations (CROs): Accelerating drug development with high-throughput, reagent-free screening.',
      'Biobanks & Tissue Repositories: Rapid quality control and viability testing of stored biological samples.',
      'Genomic Research Labs: Upstream sample quality checks (DNA/RNA purity) before expensive sequencing.',
      'Academic Medical Centers: Translational research partnering on novel biomarker discovery.',
    ],
  },
  {
    id: 'veterinary-animal-health',
    icon: '🐾',
    title: 'Veterinary & Animal Health',
    bullets: [
      'Small Animal Practice (Vet): Clinical diagnostics for dogs/cats using the same "human-grade" physics engine.',
      'Equine & Large Animal: Stall-side testing for performance horses and livestock (Sepsis, IgG).',
      'Exotic & Zoo Medicine: Micro-sample diagnostics for small/dangerous species where blood volume is limited.',
      'Food Safety & Agriculture: Detecting pathogens (Salmonella, E. coli) in biological food samples.',
    ],
  },
]

export default function WhoWeServePage() {
  const [openSection, setOpenSection] = useState<string | null>(sections[0]?.id ?? null)

  return (
    <div className={`pt-20 pb-24 bg-black text-white min-h-screen ${plusJakarta.className}`}>
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-10 sm:mb-14 md:mb-16 text-center">
          <p className="text-xs sm:text-sm font-semibold tracking-[0.3em] uppercase text-cyan-400/80 mb-4">
            Who We Serve
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.3rem] font-bold tracking-tight mb-4">
            Providers. Employers. Health Systems. Clinics. Patients. And more.
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            We serve the entire ecosystem with a single standard of truth: AI-driven, label-free, cost-efficient, and immediate.
          </p>
        </header>

        <div className="space-y-4">
          {sections.map((section) => {
            const isOpen = openSection === section.id
            return (
              <div
                key={section.id}
                className="group rounded-2xl border border-white/10 bg-white/[0.02] hover:border-cyan-400/40 hover:bg-white/[0.04] transition-all duration-300 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenSection(isOpen ? null : section.id)}
                  className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-3 text-left">
                    <span className="text-xl sm:text-2xl" aria-hidden>
                      {section.icon}
                    </span>
                    <div>
                      <h2 className="text-base sm:text-lg md:text-xl font-semibold tracking-tight">
                        {section.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                        Click to expand
                      </p>
                    </div>
                  </div>
                  <span
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-xs text-slate-200 group-hover:border-cyan-400/60 group-hover:text-cyan-300 transition"
                    aria-hidden
                  >
                    {isOpen ? '−' : '+'}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-0 border-t border-white/10">
                    <ul className="space-y-2.5 sm:space-y-3 text-sm sm:text-base text-slate-200">
                      {section.bullets.map((item) => (
                        <li key={item} className="flex gap-2">
                          <span className="mt-1 h-1.5 w-1.5 rounded-full bg-cyan-400/80 shrink-0" aria-hidden />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}

