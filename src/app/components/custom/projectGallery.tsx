'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import ImageViewer from './imageViewer';
import { assetUrl } from '@/lib/assetUrl';
import { en } from '@/lib/i18n/en';

type Props = {
  images: string[];
  projectTitle: string;
};

type Theme = 'dark' | 'light';

const PAGE_SIZE = 9;

function classifyImages(images: string[]) {
  const dark: string[] = [];
  const light: string[] = [];
  const other: string[] = [];

  for (const image of images) {
    if (image.includes('/Dark System/')) dark.push(image);
    else if (image.includes('/Light System/')) light.push(image);
    else other.push(image);
  }

  return { dark, light, other };
}

export default function ProjectGallery({ images, projectTitle }: Props) {
  const groups = useMemo(() => classifyImages(images), [images]);
  const hasThemeFilters = groups.dark.length > 0 && groups.light.length > 0;
  const [theme, setTheme] = useState<Theme>('dark');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [selected, setSelected] = useState(0);

  if (images.length === 0) {
    return (
      <div className="flex w-full flex-col gap-5">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="bg-gradient-to-r from-[#6366f1] to-[#a855f7] bg-clip-text text-2xl font-bold text-transparent md:text-3xl">
            {en.projects.gallery.title}
          </h2>
        </div>
        <div className="gallery-empty relative overflow-hidden rounded-3xl border border-amber-400/25 bg-amber-400/[0.06] p-6 md:p-8">
          <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-300/60 to-transparent" />
          <div className="flex items-start gap-4">
            <span className="gallery-empty-icon flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-amber-300/20 bg-amber-300/10 text-amber-300">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-5 w-5">
                <path d="m2 2 20 20" />
                <path d="M10.41 10.41a2 2 0 1 1-2.83-2.83" />
                <path d="M13.5 13.5 6 21" />
                <path d="M18 12l3 3" />
                <path d="M3.59 3.59A2 2 0 0 0 3 5v14a2 2 0 0 0 2 2h14" />
                <path d="M21 15V5a2 2 0 0 0-2-2H9" />
              </svg>
            </span>
            <div className="min-w-0">
              <h3 className="gallery-empty-title text-sm font-semibold text-amber-100 md:text-base">
                {en.projects.gallery.unavailableTitle}
              </h3>
              <p className="gallery-empty-copy mt-1.5 max-w-2xl text-sm leading-7 text-amber-100/75">
                {en.projects.gallery.unavailableBody}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const activeImages = hasThemeFilters
    ? theme === 'dark'
      ? [...groups.dark, ...groups.other]
      : [...groups.light, ...groups.other]
    : images;

  const visibleImages = activeImages.slice(0, visibleCount);
  const remaining = activeImages.length - visibleImages.length;
  const selectedIndex = Math.min(selected, activeImages.length - 1);
  const selectedImage = activeImages[selectedIndex];

  const selectTheme = (nextTheme: Theme) => {
    setTheme(nextTheme);
    setVisibleCount(PAGE_SIZE);
    setSelected(0);
  };

  const selectImage = (index: number) => {
    setSelected(index);
    // Ensure the chosen thumbnail stays reachable for the "Show more" flow.
    if (index >= visibleCount) setVisibleCount(Math.ceil((index + 1) / PAGE_SIZE) * PAGE_SIZE);
  };

  const goTo = (delta: number) => selectImage((selectedIndex + delta + activeImages.length) % activeImages.length);

  return (
    <div className="flex w-full flex-col gap-5">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="bg-gradient-to-r from-[#6366f1] to-[#a855f7] bg-clip-text text-2xl font-bold text-transparent md:text-3xl">
          {en.projects.gallery.title}
        </h2>
        <span className="text-xs text-gray-400 md:text-sm">{en.projects.gallery.imageCount(activeImages.length)}</span>
      </div>

      {hasThemeFilters ? (
        <div className="flex flex-wrap items-center gap-2.5" role="group" aria-label={en.projects.gallery.themeFilterLabel}>
          <span className="me-1 text-xs text-gray-400">{en.projects.gallery.themeLabel}</span>
          <button
            type="button"
            onClick={() => selectTheme('dark')}
            aria-pressed={theme === 'dark'}
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-all duration-300 md:text-sm ${
              theme === 'dark'
                ? 'border-transparent bg-gradient-to-r from-[#4f52c9] to-[#8644c5] text-white shadow-lg shadow-purple-500/25'
                : 'border-white/10 bg-white/5 text-gray-300 hover:bg-white/10'
            }`}
          >
            <span className="h-2.5 w-2.5 rounded-full bg-slate-900 ring-1 ring-white/40" />
            {en.projects.gallery.dark}
            <span className="text-[10px] opacity-70">({groups.dark.length})</span>
          </button>
          <button
            type="button"
            onClick={() => selectTheme('light')}
            aria-pressed={theme === 'light'}
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-all duration-300 md:text-sm ${
              theme === 'light'
                ? 'border-transparent bg-gradient-to-r from-[#4f52c9] to-[#8644c5] text-white shadow-lg shadow-purple-500/25'
                : 'border-white/10 bg-white/5 text-gray-300 hover:bg-white/10'
            }`}
          >
            <span className="h-2.5 w-2.5 rounded-full bg-white ring-1 ring-black/20" />
            {en.projects.gallery.light}
            <span className="text-[10px] opacity-70">({groups.light.length})</span>
          </button>
        </div>
      ) : null}

      {/* ── Interactive viewer ─────────────────────────────────────────── */}
      <ImageViewer
        src={assetUrl(selectedImage)}
        alt={en.projects.gallery.imageAlt(selectedIndex + 1, activeImages.length, projectTitle)}
      />

      {/* ── Viewer navigation ──────────────────────────────────────────── */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => goTo(-1)}
          aria-label={en.projects.gallery.previous}
          className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs text-gray-300 transition-all duration-300 hover:border-white/25 hover:text-white active:scale-95 md:text-sm"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-4 w-4 rotate-180"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
          {en.projects.gallery.previous}
        </button>
        <span className="text-xs text-gray-500 md:text-sm">
          {selectedIndex + 1} / {activeImages.length}
        </span>
        <button
          type="button"
          onClick={() => goTo(1)}
          aria-label={en.projects.gallery.next}
          className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs text-gray-300 transition-all duration-300 hover:border-white/25 hover:text-white active:scale-95 md:text-sm"
        >
          {en.projects.gallery.next}
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-4 w-4"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
        </button>
      </div>

      {/* ── Thumbnails ─────────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 lg:gap-4">
        {visibleImages.map((image, index) => {
          const isSelected = index === selectedIndex;
          return (
            <button
              key={image}
              type="button"
              onClick={() => selectImage(index)}
              aria-label={en.projects.gallery.viewThumb(index + 1)}
              aria-current={isSelected ? 'true' : undefined}
              title={en.projects.gallery.thumbTitle(index + 1)}
              className={`group relative aspect-[16/10] cursor-pointer overflow-hidden rounded-2xl border transition-all duration-300 ${
                isSelected
                  ? 'border-[#a78bfa] ring-2 ring-[#6366f1]/50 shadow-lg shadow-purple-500/20'
                  : 'border-white/10 hover:border-purple-500/40'
              }`}
            >
              <Image
                src={assetUrl(image)}
                alt={en.projects.gallery.thumbAlt(index + 1, projectTitle)}
                fill
                sizes="(max-width: 639px) 50vw, (max-width: 1023px) 33vw, 25vw"
                quality={72}
                loading="lazy"
                className={`object-cover object-top transition-transform duration-700 group-hover:scale-105 ${isSelected ? 'scale-105' : ''}`}
              />
              <span
                className={`absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent transition-opacity duration-300 ${
                  isSelected ? 'opacity-40' : 'opacity-0 group-hover:opacity-100'
                }`}
              />
              <span
                className={`absolute bottom-2 left-2 rounded-md px-1.5 py-0.5 text-[10px] font-medium transition-all duration-300 ${
                  isSelected ? 'bg-[#6366f1] text-white' : 'bg-black/60 text-white/80 opacity-0 group-hover:opacity-100'
                }`}
              >
                {index + 1}
              </span>
              {isSelected ? (
                <span className="absolute top-2 right-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#6366f1] text-white shadow-md">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-3.5 w-3.5"><path d="M20 6 9 17l-5-5" /></svg>
                </span>
              ) : null}
            </button>
          );
        })}
      </div>

      {remaining > 0 || visibleCount > PAGE_SIZE ? (
        <div className="flex flex-wrap justify-center gap-3 pt-1">
          {remaining > 0 ? (
            <button
              type="button"
              onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-2.5 text-sm text-gray-200 transition-all duration-300 hover:scale-105 hover:bg-white/10 active:scale-95"
            >
              {en.projects.gallery.showMore}
              <span className="text-xs text-gray-400">({en.projects.gallery.remaining(remaining)})</span>
            </button>
          ) : null}
          {visibleCount > PAGE_SIZE ? (
            <button
              type="button"
              onClick={() => setVisibleCount(PAGE_SIZE)}
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-transparent px-5 py-2.5 text-sm text-gray-300 transition-all duration-300 hover:bg-white/5"
            >
              {en.projects.gallery.showLess}
            </button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
