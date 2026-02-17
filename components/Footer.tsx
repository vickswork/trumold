import Link from 'next/link'
import Image from 'next/image'

const offerings = [
  'Clinical Chemistry',
  'Hematology & Coagulation',
  'Immunology & Serology',
  'Infectious Disease Testing',
  'Molecular Diagnostics & Genetics',
  'Toxicology & Therapeutic Drug Monitoring',
  'Centralized Lab Services',
  'Mail-Order & At-Home Diagnostics',
  'Embedded & White-Labeled Labs',
  'On-Site & Near-Site Lab Buildout',
]

const programs = [
  'Hormone, Metabolic & Longevity',
  'Sexual Health & Reproductive Care',
  'Chronic Care & Disease Management',
  'Behavioral Health & Neurology',
  'Employer, Payer & Population Health',
  'Specialty & Emerging Programs',
  'Clinical Trials & CRO Support',
  'Concierge & Executive Health',
]

const capabilities = [
  'Reference Lab Coverage',
  'AI-Driven Molecular Diagnostics',
  'Custom LDTs & Partner Panels',
  'CLIA-Certified Operations',
  'Rapid Launch & Scale',
  'Integrated Reporting',
  'Performance & Validation',
]

const documents = [
  { label: 'Get Started', href: '/partner' },
  { label: 'Capabilities', href: '/capabilities' },
  { label: 'Who We Serve', href: '/who-we-serve' },
  { label: 'About Us', href: '/about' },
  { label: 'How It Works', href: '/how-it-works' },
  { label: 'Trust Center', href: '#' },
  { label: 'Privacy Statement', href: '#' },
  { label: 'Terms of Use', href: '#' },
  { label: 'Compliance', href: '#' },
  { label: 'Cookies', href: '#' },
]

const socialButtons = [
  { label: 'YOUTUBE', href: '#' },
  { label: 'X', href: '#' },
  { label: 'LINKEDIN', href: '#' },
  { label: 'GITHUB', href: '#' },
]

const footerScreenshots = [
  { src: '/footer-screenshot-1.png', alt: 'TrumolDX in action' },
  { src: '/footer-screenshot-2.png', alt: 'TrumolDX platform' },
]

export default function Footer() {
  return (
    <footer className="bg-white text-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
          {/* Left: copyright, cookies, language, stickers, social */}
          <div className="lg:w-48 shrink-0 space-y-2">
            <p className="text-xs text-gray-700">
              © 2026 TrumolDX. All rights reserved.
            </p>
            <hr className="border-gray-300" />
            <Link
              href="#"
              className="text-xs text-gray-700 hover:text-gray-900 underline underline-offset-2"
            >
              Cookies Settings
            </Link>
            <hr className="border-gray-300" />
            <div className="flex items-center gap-3 text-xs flex-wrap">
              <span className="flex gap-2">
                <button type="button" className="text-gray-700 hover:text-gray-900">
                  US
                </button>
                <button type="button" className="text-gray-700 hover:text-gray-900">
                  UK
                </button>
              </span>
              {/* Stickers: full image visible, no crop */}
              {footerScreenshots.map(({ src, alt }) => (
                <div key={src} className="relative h-9 w-14 shrink-0 rounded overflow-hidden">
                  <Image
                    src={src}
                    alt={alt}
                    fill
                    className="object-contain rounded"
                    sizes="56px"
                  />
                </div>
              ))}
            </div>
            <div className="flex flex-col gap-1">
              {socialButtons.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  className="inline-flex items-center justify-center rounded-full border border-gray-300 bg-white px-3 py-1.5 text-[10px] font-medium text-gray-800 hover:border-gray-400 hover:bg-gray-50 transition"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Right: 4 columns */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 flex-1 min-w-0">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wide text-gray-900 mb-2">
                Offerings
              </h4>
              <ul className="space-y-1.5 text-xs text-gray-700">
                {offerings.map((item) => (
                  <li key={item}>
                    <Link href="/capabilities" className="hover:text-gray-900 transition">
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wide text-gray-900 mb-2">
                Programs
              </h4>
              <ul className="space-y-1.5 text-xs text-gray-700">
                {programs.map((item) => (
                  <li key={item}>
                    <Link href="/capabilities" className="hover:text-gray-900 transition">
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wide text-gray-900 mb-2">
                How It Works
              </h4>
              <ul className="space-y-1.5 text-xs text-gray-700">
                {capabilities.map((item) => (
                  <li key={item}>
                    <Link href="/capabilities" className="hover:text-gray-900 transition">
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wide text-gray-900 mb-2">
                Documents
              </h4>
              <ul className="space-y-1.5 text-xs text-gray-700">
                {documents.map(({ label, href }) => (
                  <li key={label}>
                    <Link href={href} className="hover:text-gray-900 transition">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
