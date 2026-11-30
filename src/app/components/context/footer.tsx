import Link from 'next/link'
import BackToTop from './BackToTop'
import { en } from '@/lib/i18n/en'
import { social } from '@/lib/social'

const quickLinks = [
  { label: en.footer.quickLinks[0], href: '/#home' },
  { label: en.footer.quickLinks[1], href: '/projects' },
  { label: en.footer.quickLinks[2], href: '/#about' },
  { label: en.footer.quickLinks[3], href: '/#showcase' },
  { label: en.footer.quickLinks[4], href: '/#contact' },
]

const services = [
  { label: en.footer.services[0], href: '/order-site' },
  { label: en.footer.services[1], href: '/order-site' },
  { label: en.footer.services[2], href: '/order-site' },
  { label: en.footer.services[3], href: '/order-site' },
]

const technologies = [
  { label: 'React', src: '/svgs/reactjs.svg' },
  { label: 'Next.js', src: '/svgs/nextjs.svg' },
  { label: 'TypeScript', src: '/svgs/typescript.png' },
  { label: 'Node.js', src: '/svgs/nodejs.svg' },
  { label: 'PostgreSQL', src: '/svgs/postgresql.png' },
  { label: 'Docker', src: '/svgs/docker.svg' },
]

function TelegramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
    </svg>
  )
}

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  )
}

function ExternalArrowIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="m19.5 19.5-15-15m0 0v11.25m0-11.25h11.25" />
    </svg>
  )
}

function ColumnTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="flex items-center gap-2 text-sm font-bold text-white">
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-[#6366f1] to-[#a855f7]" />
      {children}
    </h3>
  )
}

function FooterLink({ href, external = false, children }: { href: string; external?: boolean; children: React.ReactNode }) {
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
      className="group relative inline-flex items-center gap-1 text-[13px] text-gray-400 transition-colors duration-300 hover:text-[#a5b4fc]"
    >
      <span aria-hidden="true" className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 rounded-full bg-gradient-to-r from-[#6366f1] to-[#a855f7] transition-transform duration-300 group-hover:scale-x-100" />
      <span className="relative">{children}</span>
      {external && (
        <ExternalArrowIcon className="relative h-3 w-3 shrink-0 -scale-x-100 text-gray-600 transition-colors duration-300 group-hover:text-[#a5b4fc]" />
      )}
    </a>
  )
}

function NavColumn({ label, title, items }: { label: string; title: string; items: { label: string; href: string }[] }) {
  return (
    <nav aria-label={label}>
      <ColumnTitle>{title}</ColumnTitle>
      <ul className="mt-4 flex flex-col gap-3">
        {items.map((item) => (
          <li key={item.label}>
            <FooterLink href={item.href}>{item.label}</FooterLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-gradient-to-b from-[#0b0718] via-[#080511] to-[#0b0718]">
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#6366f1]/50 to-transparent" />
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 right-1/4 h-72 w-72 rounded-full bg-[#6366f1]/10 blur-[100px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 left-1/4 h-72 w-72 rounded-full bg-[#a855f7]/10 blur-[100px]" />

      <div className="relative mx-auto w-full max-w-[1440px] px-[5%] sm:px-6 lg:px-[5%]">
        {/* Contact CTA band */}
        <section className="border-b border-white/10 pb-9 pt-10 text-center md:pt-12">
          <div className="mx-auto max-w-2xl">
            <p className="text-xs font-medium text-[#a78bfa]">{en.footer.cta.eyebrow}</p>
            <h2 className="mt-2 text-xl font-bold leading-relaxed text-white md:text-2xl">
              {en.footer.cta.titleLead}{' '}
              <span className="bg-gradient-to-r from-[#6366f1] to-[#a855f7] bg-clip-text text-transparent">{en.footer.cta.titleAccent}</span>
            </h2>
            <p className="mt-2 text-sm leading-7 text-gray-400">{en.footer.cta.description}</p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              {social.telegram && (
                <a
                  href={social.telegram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#4f52c9] to-[#8644c5] px-5 py-3 text-sm font-medium text-white shadow-lg shadow-purple-500/25 transition-all duration-300 hover:scale-105 hover:shadow-purple-500/40 active:scale-95"
                >
                  <TelegramIcon className="h-4 w-4" />
                  {en.footer.cta.telegram}
                </a>
              )}
              <Link
                href="/order-site"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm text-gray-200 transition-all duration-300 hover:bg-white/10 hover:text-white"
              >
                {en.footer.cta.order}
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-4 w-4"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
              </Link>
            </div>
          </div>
        </section>

        {/* Main columns */}
        <div className="grid grid-cols-1 gap-10 py-10 sm:grid-cols-2 lg:grid-cols-6 lg:gap-8 lg:py-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-2">
            <Link href="/" className="group flex w-fit items-center gap-3">
              <span className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#4f52c9]/30 to-[#8644c5]/30 shadow-lg shadow-purple-500/10">
                <span aria-hidden="true" className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="relative h-5 w-5 text-[#c4b5fd]"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>
              </span>
              <span className="flex flex-col">
                <span className="bg-gradient-to-r from-[#818cf8] to-[#c084fc] bg-clip-text text-base font-extrabold text-transparent">{en.nav.brand.name}</span>
                <span className="mt-0.5 text-[10px] font-medium tracking-wide text-gray-400">{en.nav.brand.tagline}</span>
              </span>
            </Link>

            <p className="mt-5 max-w-xs text-[13px] leading-7 text-gray-400">{en.footer.about[0]}</p>
            <p className="mt-3 max-w-xs text-[13px] leading-7 text-gray-500">{en.footer.about[1]}</p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-[11px] text-emerald-300">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              {en.footer.status}
            </div>

            {(social.telegram || social.githubUrl) && (
              <div className="mt-5 flex items-center gap-2">
                {social.telegram && (
                  <a href={social.telegram.url} target="_blank" rel="noopener noreferrer" aria-label={`${en.a11y.telegram} ${social.telegram.handle}`} title={`${en.a11y.telegram} ${social.telegram.handle}`} className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gray-400 transition-all duration-300 hover:border-[#229ED9]/40 hover:bg-[#229ED9]/15 hover:text-[#229ED9]">
                    <TelegramIcon className="h-4 w-4" />
                  </a>
                )}
                {social.githubUrl && (
                  <a href={social.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`${en.a11y.github} ${social.githubUsername}`} title={`${en.a11y.github} ${social.githubUsername}`} className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gray-400 transition-all duration-300 hover:border-white/25 hover:bg-white/10 hover:text-white">
                    <GithubIcon className="h-4 w-4" />
                  </a>
                )}
              </div>
            )}
          </div>

          <NavColumn label={en.footer.columns.quickLinks} title={en.footer.columns.quickLinks} items={quickLinks} />
          <NavColumn label={en.footer.columns.services} title={en.footer.columns.services} items={services} />

          {/* Technologies */}
          <div>
            <ColumnTitle>{en.footer.columns.technologies}</ColumnTitle>
            <ul className="mt-4 flex flex-col gap-2">
              {technologies.map((tech) => (
                <li key={tech.label} className="flex items-center gap-2.5 rounded-lg border border-white/5 bg-white/[0.03] px-3 py-2 text-[12px] text-gray-300 transition-colors duration-300 hover:border-purple-500/30 hover:bg-white/[0.06]">
                  <img src={tech.src} alt="" aria-hidden="true" className="h-4 w-4 object-contain" loading="lazy" decoding="async" />
                  <span>{tech.label}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          {(social.telegramContacts.length > 0 || social.githubUrl) && (
            <div>
              <ColumnTitle>{en.footer.columns.contact}</ColumnTitle>
              <ul className="mt-4 flex flex-col gap-2">
                {social.telegramContacts.map((contact) => (
                  <li key={contact.url}>
                    <a href={contact.url} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-2.5 rounded-xl border border-white/5 bg-white/[0.03] px-3 py-2 transition-all duration-300 hover:border-[#229ED9]/30 hover:bg-[#229ED9]/10">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#229ED9]/15 text-[#229ED9]">
                        <TelegramIcon className="h-4 w-4" />
                      </span>
                      <span className="flex min-w-0 flex-col">
                        <span className="text-[11px] font-medium text-gray-300">{en.footer.telegramLabel}</span>
                        <span dir="ltr" className="text-[11px] text-gray-500 transition-colors group-hover:text-gray-300">{contact.handle || contact.url.replace(/^https?:\/\//, '')}</span>
                      </span>
                    </a>
                  </li>
                ))}
                {social.githubUrl && (
                  <li>
                    <a href={social.githubUrl} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-2.5 rounded-xl border border-white/5 bg-white/[0.03] px-3 py-2 transition-all duration-300 hover:border-white/20 hover:bg-white/[0.07]">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/10 text-white">
                        <GithubIcon className="h-4 w-4" />
                      </span>
                      <span className="flex min-w-0 flex-col">
                        <span className="text-[11px] font-medium text-gray-300">{en.footer.githubLabel}</span>
                        <span dir="ltr" className="text-[11px] text-gray-500 transition-colors group-hover:text-gray-300">{social.githubUsername ? `github.com/${social.githubUsername}` : 'github.com'}</span>
                      </span>
                    </a>
                  </li>
                )}
              </ul>
            </div>
          )}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 text-center sm:flex-row sm:text-start">
          <div className="flex flex-col gap-1">
            <p className="text-sm font-bold text-gray-200">{en.footer.copyright}</p>
            <p className="text-[11px] text-gray-500">
              {en.footer.builtWith} <span aria-hidden="true" className="text-[#a78bfa]">♥</span> {en.footer.builtBy}
            </p>
          </div>
          <BackToTop />
        </div>
      </div>
    </footer>
  )
}