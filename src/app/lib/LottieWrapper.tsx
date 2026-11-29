'use client'

import dynamic from 'next/dynamic'
import { useEffect, useRef, useState } from 'react'
import { en } from '@/lib/i18n/en'

const LottieAnimation = dynamic(
  () => import('./LottieAnimation').then((mod) => mod.RocketProg),
  {
    ssr: false,
    loading: () => <LottiePlaceholder />,
  }
);

function LottiePlaceholder() {
  return (
    <div className="flex h-[240px] w-full items-center justify-center text-sm text-gray-400 md:h-[320px]">
      {en.common.loadingAnimation}
    </div>
  );
}

type IdleWindow = Window & {
  requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
  cancelIdleCallback?: (id: number) => void;
};

/**
 * The rocket animation is a large Lottie file. Mount it only when it enters the
 * viewport and only after the browser is idle, so route changes stay responsive.
 */
export function RocketProg() {
  const hostRef = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let idleId: number | undefined;
    let timeoutId: ReturnType<typeof setTimeout> | undefined;
    let cancelled = false;

    const mountWhenIdle = () => {
      if (cancelled) return;
      const idleWindow = window as IdleWindow;

      if (typeof idleWindow.requestIdleCallback === 'function') {
        idleId = idleWindow.requestIdleCallback(() => setShow(true), { timeout: 1200 });
      } else {
        timeoutId = setTimeout(() => setShow(true), 250);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          mountWhenIdle();
          observer.disconnect();
        }
      },
      { rootMargin: '200px' }
    );

    observer.observe(host);

    return () => {
      cancelled = true;
      observer.disconnect();
      if (idleId !== undefined) (window as IdleWindow).cancelIdleCallback?.(idleId);
      if (timeoutId !== undefined) clearTimeout(timeoutId);
    };
  }, []);

  return (
    <div ref={hostRef} className="flex min-h-[240px] w-[300px] items-center justify-center md:min-h-[320px] md:w-[400px]">
      {show ? <LottieAnimation /> : <LottiePlaceholder />}
    </div>
  );
}
