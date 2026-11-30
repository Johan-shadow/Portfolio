'use client';

import { useEffect, useRef, type PointerEvent } from 'react';
import { en } from '@/lib/i18n/en';

const visual = en.home.about.visual;

export default function AboutVisual() {
  const cardRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef(0);

  useEffect(() => {
    return () => cancelAnimationFrame(frameRef.current);
  }, []);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    if (frameRef.current) return;
    frameRef.current = requestAnimationFrame(() => {
      frameRef.current = 0;
      card.style.setProperty('--spot-x', `${x}px`);
      card.style.setProperty('--spot-y', `${y}px`);
      card.style.setProperty('--tilt-x', `${((y / rect.height) - 0.5) * -6}deg`);
      card.style.setProperty('--tilt-y', `${((x / rect.width) - 0.5) * 6}deg`);
    });
  };

  const resetPointer = () => {
    cancelAnimationFrame(frameRef.current);
    frameRef.current = 0;
    const card = cardRef.current;
    if (!card) return;
    card.style.setProperty('--tilt-x', '0deg');
    card.style.setProperty('--tilt-y', '0deg');
  };

  return (
    <figure
      className="about-visual relative mx-auto w-full max-w-[520px] lg:mx-0"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
    >
      <div aria-hidden="true" className="about-visual-halo absolute -inset-8 rounded-[3rem]" />
      <div aria-hidden="true" className="about-orbit absolute -inset-5 rounded-[2.25rem]" />

      <div ref={cardRef} className="about-visual-card relative overflow-hidden rounded-[26px] border border-white/10 bg-[#0b1020] p-5 shadow-2xl shadow-black/30 sm:p-6">
        <div aria-hidden="true" className="about-visual-spot absolute inset-0" />

        <div className="relative">
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[11px] font-bold tracking-tight text-white">
              {visual.monogram}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.07] px-3 py-1.5 text-[11px] font-medium text-emerald-300">
              <span aria-hidden="true" className="about-pulse h-1.5 w-1.5 rounded-full bg-emerald-400" />
              {visual.status}
            </span>
          </div>

          <div aria-hidden="true" className="mt-5 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
            <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-rose-400/60" />
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400/60" />
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/60" />
              <span dir="ltr" className="ml-2 truncate rounded-md bg-white/5 px-2 py-1 text-[10px] text-gray-500">{visual.preview.domain}</span>
            </div>

            <div className="about-preview bg-[#0a0918] p-4 sm:p-5">
              <div className="flex items-center justify-between gap-4">
                <span className="text-[9px] font-semibold uppercase tracking-[0.22em] text-gray-500">{visual.preview.brand}</span>
                <span className="flex gap-3 text-[9px] text-gray-500">
                  {visual.preview.nav.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </span>
              </div>

              <p className="mt-7 text-[22px] font-bold leading-[1.12] tracking-tight text-white sm:text-2xl">
                {visual.preview.headline}{' '}
                <span className="bg-gradient-to-r from-[#818cf8] to-[#c084fc] bg-clip-text text-transparent">
                  {visual.preview.accent}
                </span>
              </p>
              <p className="mt-2 max-w-[26ch] text-[11px] leading-5 text-gray-400">{visual.preview.body}</p>

              <div className="mt-4 flex items-center gap-3">
                <span className="rounded-lg bg-gradient-to-r from-[#4f52c9] to-[#8644c5] px-3 py-1.5 text-[10px] font-semibold text-white">
                  {visual.preview.cta}
                </span>
                <span className="h-1.5 w-12 rounded-full bg-white/10" />
              </div>

              <div className="mt-5 grid grid-cols-3 gap-2">
                {[0, 1, 2].map((item) => (
                  <span key={item} className="flex h-12 items-end rounded-lg border border-white/10 bg-white/[0.035] p-2">
                    <span className="h-1 w-full rounded-full bg-white/15" />
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-4 flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
            <span aria-hidden="true" className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#a78bfa]/10 text-[#a78bfa]">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                <path d="M12 3v3" />
                <path d="M12 18v3" />
                <path d="M3 12h3" />
                <path d="M18 12h3" />
                <circle cx="12" cy="12" r="4" />
              </svg>
            </span>
            <div className="min-w-0">
              <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-gray-500">{visual.currentlyTitle}</p>
              <p className="mt-1 text-[13px] leading-5 text-gray-300">{visual.currentlyText}</p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-[10px] uppercase tracking-[0.16em] text-gray-500">{visual.stackLabel}</span>
            {visual.stack.map((item) => (
              <span key={item} className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] font-medium text-gray-300">
                {item}
              </span>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
            <span className="text-[10px] uppercase tracking-[0.16em] text-gray-500">{visual.note}</span>
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5 text-[#a78bfa]">
              <path d="M5 12h14" />
              <path d="m13 6 6 6-6 6" />
            </svg>
          </div>
        </div>
      </div>

      <span aria-hidden="true" className="about-float about-float-a absolute -left-3 top-20 hidden rounded-xl border border-white/10 bg-[#111827] px-3 py-2 text-[10px] font-medium text-gray-300 shadow-xl shadow-black/20 sm:block">
        {visual.stack[0]}
      </span>

    </figure>
  );
}