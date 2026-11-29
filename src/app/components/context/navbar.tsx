import Link from 'next/link'
import ThemeToggle from '../ui/ThemeToggle'
import MobileMenu from './MobileMenu'
import { en } from '@/lib/i18n/en'

const mobileLinks = [
  { href: '/#home', context: en.nav.links.home, spanId: 'menu-link-home' },
  { href: '/#about', context: en.nav.links.about, spanId: 'menu-link-about' },
  { href: '/#showcase', context: en.nav.links.team, spanId: 'menu-link-showcase' },
  { href: '/#contact', context: en.nav.links.contact, spanId: 'menu-link-contact' },
  { href: '/projects', context: en.nav.links.projects, spanId: 'menu-link-projects' },
  { href: '/order-site', context: en.nav.links.order, spanId: 'menu-link-order' },
  { href: '/consult', context: en.nav.links.consult, spanId: 'menu-link-consult' },
]

type NavLinkProps = {
  href: string
  context: string
  /** span id hooked into the homepage scroll-spy (`link-*`) */
  id?: string
  active?: boolean
}

/**
 * Desktop header nav item: pill-shaped, soft hover fill; the active item gets
 * the `.nav-active` tinted pill plus gradient text (static `active` prop, or
 * toggled by the homepage scroll-spy).
 */
export function HeaderNavLink({ href, context, id, active }: NavLinkProps) {
  return (
    <Link
      href={href}
      className={`group relative flex items-center whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-medium transition-all duration-300 ${
        active ? 'nav-active text-white' : 'text-gray-300 hover:bg-white/10 hover:text-white'
      }`}
    >
      <span
        id={id}
        className={`flex items-center ${active ? 'bg-gradient-to-r from-[#6366f1] to-[#a855f7] bg-clip-text text-transparent' : ''}`}
      >
        {context}
      </span>
    </Link>
  )
}

/** Brand lockup: gradient logo mark with a shine sweep + name/tagline stack. */
export function HeaderBrand() {
  return (
    <Link href="/" className="group flex shrink-0 items-center gap-3" aria-label={en.a11y.brandHome}>
      <span className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-r from-[#4f52c9] to-[#8644c5] shadow-lg shadow-purple-500/25 transition-transform duration-300 group-hover:scale-105">
        <span
          aria-hidden="true"
          className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full"
        />
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="relative h-5 w-5"
          aria-hidden="true"
        >
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      </span>
      <span className="flex min-w-0 flex-col leading-tight">
        <h1 className="m-0 text-base font-extrabold text-white lg:text-lg">{en.nav.brand.name}</h1>
        <span className="text-[10px] font-medium tracking-wide text-gray-400">{en.nav.brand.tagline}</span>
      </span>
    </Link>
  )
}

/** Primary conversion CTA — fills the header's end side on sm+ screens. */
export function HeaderCta() {
  return (
    <Link
      href="/order-site"
      className="group hidden items-center gap-2 rounded-xl bg-gradient-to-r from-[#4f52c9] to-[#8644c5] px-4 py-2 text-sm font-medium text-white shadow-lg shadow-purple-500/25 transition-all duration-300 hover:shadow-purple-500/40 hover:brightness-110 active:scale-95 sm:inline-flex"
    >
      {en.nav.cta}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
      >
        <path d="M5 12h14" />
        <path d="m12 5 7 7-7 7" />
      </svg>
    </Link>
  )
}

export default function Navbar() {
  return (
    <nav className="fixed inset-x-0 top-0 z-20 h-16 border-b border-white/5 bg-[#030014]/60 backdrop-blur-xl transition-all duration-500">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-[5%] sm:px-6 lg:px-[5%]">
        {/* start (left in LTR): brand — divider — pill menu */}
        <div className="flex min-w-0 items-center gap-4">
          <HeaderBrand />
          <span className="hidden h-8 w-px bg-white/10 lg:block" aria-hidden="true" />
          <div className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/2 p-1.5 lg:flex">
            <HeaderNavLink href='/#home' id='link-home' context={en.nav.links.home} />
            <HeaderNavLink href='/#about' id='link-about' context={en.nav.links.about} />
            <HeaderNavLink href='/#showcase' id='link-showcase' context={en.nav.links.team} />
            <HeaderNavLink href='/#contact' id='link-contact' context={en.nav.links.contact} />
            <span className="nav-divider mx-1 h-5 w-px bg-white/10" aria-hidden="true" />
            <HeaderNavLink href='/projects' id='link-projects' context={en.nav.links.projects} />
            <HeaderNavLink href='/order-site' id='link-order' context={en.nav.links.order} />
            <HeaderNavLink href='/consult' id='link-consult' context={en.nav.links.consult} />
          </div>
        </div>

        {/* end (right in LTR): CTA — theme toggle — mobile menu */}
        <div className="flex shrink-0 items-center gap-2.5">
          <HeaderCta />
          <ThemeToggle />
          <div className="lg:hidden">
            <MobileMenu links={mobileLinks} />
          </div>
        </div>
      </div>
    </nav>
  )
}
