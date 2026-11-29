'use client';

import Lottie, { type LottieRefCurrentProps } from 'lottie-react';
import { useEffect, useRef, useState } from 'react';
import animationData from '../../../public/lottie/rocketprg.json';

const RocketProg = () => {
  const hostRef = useRef<HTMLDivElement>(null);
  const lottieRef = useRef<LottieRefCurrentProps>(null);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setReduceMotion(mediaQuery.matches);
    updatePreference();

    const host = hostRef.current;
    const observer = host
      ? new IntersectionObserver(
          ([entry]) => setInView(entry.isIntersecting),
          { rootMargin: '100px' }
        )
      : null;

    if (observer && host) observer.observe(host);
    mediaQuery.addEventListener('change', updatePreference);

    return () => {
      mediaQuery.removeEventListener('change', updatePreference);
      observer?.disconnect();
    };
  }, []);

  useEffect(() => {
    const player = lottieRef.current;
    if (!player) return;

    if (inView && !reduceMotion) player.play();
    else player.pause();
  }, [inView, reduceMotion]);

  return (
    <div ref={hostRef} className="w-[300px] md:w-[400px]">
      <Lottie
        lottieRef={lottieRef}
        animationData={animationData}
        loop={!reduceMotion}
        autoplay={!reduceMotion}
        rendererSettings={{
          preserveAspectRatio: 'xMidYMid meet',
          progressiveLoad: true,
        }}
      />
    </div>
  );
};

export { RocketProg };
