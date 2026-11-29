'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { en } from '@/lib/i18n/en';

type MenuLink = {
  href: string
  context: string
  /** span id hooked into the homepage scroll-spy (`menu-link-*`) */
  spanId?: string
  active?: boolean
}

/**
 * Mobile navigation drawer for small screens (<lg).
 * Slides in from the right over a blurred backdrop. Closes on backdrop click,
 * Escape, or after picking a link.
 */
export default function MobileMenu({ links }: { links: MenuLink[] }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label={en.a11y.openMenu}
        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gray-300 backdrop-blur-xl transition-all duration-300 hover:scale-105 hover:border-white/25 hover:text-white active:scale-95"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
          <line x1="4" x2="20" y1="6" y2="6" />
          <line x1="4" x2="20" y1="12" y2="12" />
          <line x1="4" x2="20" y1="18" y2="18" />
        </svg>
      </button>

      {/* Wrapper stays "visible" for the duration of the close transition so the
          fade/slide-out is not clipped; visibility:hidden also removes the
          hidden drawer from keyboard focus. Explicit h-dvh because the nav's
          backdrop-filter makes it the containing block for fixed descendants. */}
      <div
        className={`fixed inset-x-0 top-0 z-50 h-dvh transition-[visibility] duration-300 lg:hidden ${open ? 'visible' : 'invisible'}`}
        aria-hidden={!open}
      >
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`}
        />

        <aside
          role="dialog"
          aria-modal="true"
          aria-label={en.a11y.navMenu}
          className={`absolute inset-y-0 right-0 flex w-[82%] max-w-xs flex-col border-l border-white/5 bg-[#111827]/95 shadow-2xl shadow-black/40 backdrop-blur-2xl transition-transform duration-300 ease-out ${open ? 'translate-x-0' : 'translate-x-full'}`}
        >
          <div className="flex items-center justify-between border-b border-white/5 px-5 py-4">
            <span className="text-lg font-bold bg-gradient-to-r from-[#6366f1] to-[#a855f7] bg-clip-text text-transparent">{en.nav.brand.name}</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={en.a11y.closeMenu}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/10 text-gray-300 transition-all duration-300 hover:border-white/25 hover:text-white active:scale-95"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>
          </div>

          <ul className="flex flex-1 flex-col gap-1 overflow-y-auto px-3 py-4">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`flex items-center rounded-xl px-4 py-3 text-base font-medium transition-colors duration-300 ${link.active ? 'text-white' : 'text-gray-300 hover:bg-white/5 hover:text-white'}`}
                >
                  <span
                    id={link.spanId}
                    className={link.active ? 'bg-gradient-to-r from-[#6366f1] to-[#a855f7] bg-clip-text text-transparent' : undefined}
                  >
                    {link.context}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </>
  );
}
