'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import ThemeToggle from '../ui/ThemeToggle';
import MobileMenu from './MobileMenu';
import { HeaderBrand, HeaderCta, HeaderNavLink } from './navbar';
import { en } from '@/lib/i18n/en';

const links = [
  { href: '/', context: en.nav.links.home },
  { href: '/projects', context: en.nav.links.projects },
  { href: '/order-site', context: en.nav.links.order },
  { href: '/consult', context: en.nav.links.consult },
];

export default function SubNavbar() {
  const pathname = usePathname();
  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  return (
    <nav className='fixed inset-x-0 top-0 z-20 h-16 border-b border-white/5 bg-[#030014]/60 backdrop-blur-xl transition-all duration-500'>
      {/* Same width/padding rhythm as the page sections (max-w 1440, px 5%). */}
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-[5%] sm:px-6 lg:px-[5%]">
        {/* start (left in LTR): brand — divider — pill menu */}
        <div className="flex min-w-0 items-center gap-4">
          <HeaderBrand />
          <span className="hidden h-8 w-px bg-white/10 lg:block" aria-hidden="true" />
          <div className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/2 p-1.5 lg:flex">
            {links.map((link) => (
              <HeaderNavLink key={link.href} href={link.href} context={link.context} active={isActive(link.href)} />
            ))}
          </div>
        </div>

        {/* end (right in LTR): CTA — theme toggle — mobile menu */}
        <div className="flex shrink-0 items-center gap-2.5">
          <HeaderCta />
          <ThemeToggle />
          <div className="lg:hidden" key={pathname}>
            <MobileMenu
              links={links.map((link) => ({ href: link.href, context: link.context, active: isActive(link.href) }))}
            />
          </div>
        </div>
      </div>
    </nav>
  );
}
