'use client';

import { usePathname } from 'next/navigation';
import Navbar from './navbar';
import SubNavbar from './SubNavbar';

/** Homepage keeps the scroll-spy anchor nav; every other page gets the route-based header. */
export default function SiteHeader() {
  const pathname = usePathname();
  if (pathname === '/') return <Navbar />;
  return <SubNavbar />;
}
