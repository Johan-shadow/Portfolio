'use client'

import { en } from '@/lib/i18n/en'

export default function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label={en.a11y.backToTop}
      className="group inline-flex shrink-0 items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs text-gray-300 transition-all duration-300 hover:border-purple-500/30 hover:bg-white/10 hover:text-white"
    >
      {en.a11y.backToTop}
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5"><path d="m18 15-6-6-6 6" /></svg>
    </button>
  )
}
