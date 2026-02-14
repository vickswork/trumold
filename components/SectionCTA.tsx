import Link from 'next/link'

type Variant = 'dark' | 'light'

const variantClasses: Record<Variant, string> = {
  dark: 'border-cyan-400/60 bg-cyan-500/10 text-cyan-300 hover:border-cyan-400 hover:bg-cyan-500/20 hover:shadow-[0_0_30px_-5px_rgba(6,182,212,0.25)]',
  light: 'border-gray-800 bg-gray-900 text-white hover:bg-gray-800 hover:border-gray-700',
}

type SectionCTAProps = {
  variant?: Variant
  href?: string
  label?: string
}

export default function SectionCTA({ variant = 'dark', href = '/partner', label = 'Get started' }: SectionCTAProps) {
  return (
    <div className="flex justify-center mt-8 sm:mt-10">
      <Link
        href={href}
        className={`inline-flex items-center gap-2 rounded-full border-2 px-6 py-3 text-sm font-semibold transition-all duration-300 ${variantClasses[variant]}`}
      >
        {label}
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </Link>
    </div>
  )
}
