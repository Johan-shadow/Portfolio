'use client';

import { useEffect, useState } from 'react';
import { en } from '@/lib/i18n/en';

const STORAGE_KEY = 'weblab-theme';

export default function ThemeToggle() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    try {
      setTheme(
        document.documentElement.classList.contains('light') || localStorage.getItem(STORAGE_KEY) === 'light'
          ? 'light'
          : 'dark'
      );
    } catch {
      setTheme(document.documentElement.classList.contains('light') ? 'light' : 'dark');
    }
    setMounted(true);
  }, []);

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.classList.toggle('light', next === 'light');
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* storage unavailable (private mode) — theme still applies for this session */
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme === 'dark' ? en.a11y.themeToLight : en.a11y.themeToDark}
      title={theme === 'dark' ? en.a11y.themeToLight : en.a11y.themeToDark}
      className="group flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gray-300 backdrop-blur-xl transition-all duration-300 hover:scale-105 hover:border-white/25 hover:text-white active:scale-95"
    >
      <span className="block transition-transform duration-500 group-hover:rotate-12">
        {mounted && theme === 'light' ? (
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-amber-400"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" /></svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-yellow-200"><circle cx="12" cy="12" r="4" /><path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" /><path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" /></svg>
        )}
      </span>
    </button>
  );
}
