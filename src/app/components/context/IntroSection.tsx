import LinkBtn from '../custom/linkBtn'
import AboutVisual from './AboutVisual'
import { en } from '@/lib/i18n/en'

const about = en.home.about

const statIcons = [
  <svg key="code" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
    <path d="m8 8-4 4 4 4" />
    <path d="m16 8 4 4-4 4" />
    <path d="m14 4-4 16" />
  </svg>,
  <svg key="award" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
    <circle cx="12" cy="8" r="5" />
    <path d="m8.8 12.5-1.6 8 4.8-3 4.8 3-1.6-8" />
  </svg>,
  <svg key="globe" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18" />
    <path d="M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18Z" />
  </svg>,
];

export default function IntroSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="intro-section relative overflow-hidden border-y border-white/5 py-20 sm:py-24 lg:py-28"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="intro-aurora intro-aurora-a" />
        <div className="intro-aurora intro-aurora-b" />
        <div className="intro-grid" />
        <div className="intro-noise" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-[1320px] grid-cols-1 gap-14 px-5 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-8">
        <div className="intro-copy lg:col-span-7">
          <h2
            id="about-heading"
            aria-label={`${about.headlineLead} ${about.headlineAccent}`}
            className="max-w-[13ch] text-[clamp(2.65rem,7vw,5rem)] font-black leading-[0.94] tracking-[-0.05em]"
          >
            <span className="block text-white">{about.headlineLead}</span>
            <span className="mt-1 block bg-gradient-to-r from-[#818cf8] via-[#a78bfa] to-[#c084fc] bg-clip-text text-transparent">
              {about.headlineAccent}
            </span>
          </h2>

          <p className="mt-6 max-w-[44ch] text-base leading-8 text-gray-300 sm:text-lg sm:leading-9">
            {about.lede}
          </p>

          <div className="mt-5 grid max-w-2xl gap-4 text-sm leading-7 text-gray-400 sm:grid-cols-2">
            {about.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <LinkBtn
              href="#showcase"
              titleBtn={about.workCta}
              isgradient
              classParent="w-fit"
              classBtn="px-5 py-3.5"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true">
                <path d="M5 12h14" />
                <path d="m13 6 6 6-6 6" />
              </svg>
            </LinkBtn>
            <LinkBtn
              href="/consult"
              titleBtn={about.consultCta}
              classParent="w-fit"
              classBtn="bg-gradient-to-r from-[#4f52c9] to-[#8644c5] px-5 py-3.5 text-white shadow-lg shadow-purple-500/20"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
                <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4Z" />
                <path d="M8 9h8" />
                <path d="M8 13h5" />
              </svg>
            </LinkBtn>
          </div>

          <dl className="mt-10 grid grid-cols-1 divide-y divide-white/10 border-y border-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {about.stats.map((stat, index) => (
              <div
                key={stat.title}
                className={`flex gap-3 py-5 ${index === 0 ? 'sm:pr-5' : 'sm:px-5'} ${index === about.stats.length - 1 ? 'sm:pr-0' : ''}`}
              >
                <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-[#a78bfa]">
                  {statIcons[index]}
                </span>
                <div>
                  <dt className="text-sm font-semibold text-white">{stat.title}</dt>
                  <dd className="mt-1 text-xs leading-5 text-gray-400">{stat.subtitle}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>

        <div className="intro-visual lg:col-span-5">
          <AboutVisual />
        </div>
      </div>
    </section>
  )
}