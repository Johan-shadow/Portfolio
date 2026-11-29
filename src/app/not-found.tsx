import type { Metadata } from 'next';
import Link from 'next/link';
import { en } from '@/lib/i18n/en';

export const metadata: Metadata = en.meta.routes.notFound;

export default function NotFound() {
  return (
    <div className='flex min-h-screen flex-col items-center justify-center px-6 text-center'>
      <p className='bg-gradient-to-r from-[#6366f1] to-[#a855f7] bg-clip-text text-6xl font-black text-transparent'>404</p>
      <h1 className='mt-4 text-xl font-bold text-white sm:text-2xl'>{en.notFound}</h1>
      <Link
        href='/'
        className='mt-8 rounded-xl bg-gradient-to-r from-[#4f52c9] to-[#8644c5] px-5 py-3 text-sm font-medium text-white transition-all duration-300 hover:brightness-110'
      >
        {en.nav.links.home}
      </Link>
    </div>
  );
}
