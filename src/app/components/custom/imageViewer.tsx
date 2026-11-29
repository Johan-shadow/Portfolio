'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { assetUrl } from '@/lib/assetUrl';

type Props = {
  /** Absolute (already-encoded) URL of the image to inspect. */
  src: string;
  alt: string;
};

const MIN_ZOOM = 1;
const MAX_ZOOM = 5;
const ZOOM_STEP = 0.35;

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

/**
 * Interactive screenshot inspector: wheel/button zoom, click-and-drag panning,
 * keyboard navigation and fullscreen. Scrollbars appear automatically when a
 * long screenshot exceeds the viewport, so tall pages can be read top to end.
 */
export default function ImageViewer({ src, alt }: Props) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(1);
  const [dragging, setDragging] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const dragStart = useRef<{ x: number; y: number; scrollLeft: number; scrollTop: number } | null>(null);

  const resetView = useCallback(() => {
    setZoom(1);
    const viewport = scrollRef.current;
    if (viewport) viewport.scrollTo({ left: 0, top: 0 });
  }, []);

  const zoomBy = useCallback(
    (delta: number) => {
      const next = clamp(Math.round((zoom + delta) * 100) / 100, MIN_ZOOM, MAX_ZOOM);
      if (next === zoom) return;
      setZoom(next);
      if (next <= 1) resetView();
    },
    [zoom, resetView]
  );

  const fitToScreen = resetView;

  // Reset the view whenever a new image is selected.
  useEffect(() => {
    resetView();
  }, [src, resetView]);

  // Fullscreen change events (Esc key inside the native fullscreen API).
  useEffect(() => {
    const onChange = () => {
      if (!document.fullscreenElement) setFullscreen(false);
    };
    document.addEventListener('fullscreenchange', onChange);
    return () => document.removeEventListener('fullscreenchange', onChange);
  }, []);

  // Keyboard controls on the viewer.
  const onKeyDown = (event: React.KeyboardEvent) => {
    switch (event.key) {
      case '+':
      case '=':
        event.preventDefault();
        zoomBy(ZOOM_STEP);
        break;
      case '-':
        event.preventDefault();
        zoomBy(-ZOOM_STEP);
        break;
      case '0':
        event.preventDefault();
        fitToScreen();
        break;
      default:
        break;
    }
  };

  const onWheel = (event: React.WheelEvent) => {
    if (!event.ctrlKey && !event.metaKey) return; // keep plain scrolling for long screenshots
    event.preventDefault();
    zoomBy(event.deltaY < 0 ? ZOOM_STEP : -ZOOM_STEP);
  };

  const onPointerDown = (event: React.PointerEvent) => {
    const viewport = scrollRef.current;
    if (!viewport) return;
    const canPan = viewport.scrollWidth > viewport.clientWidth || viewport.scrollHeight > viewport.clientHeight;
    if (!canPan) return;
    dragStart.current = {
      x: event.clientX,
      y: event.clientY,
      scrollLeft: viewport.scrollLeft,
      scrollTop: viewport.scrollTop,
    };
    setDragging(true);
    try {
      viewport.setPointerCapture(event.pointerId);
    } catch {
      /* synthetic or inactive pointer — dragging still works while held */
    }
  };

  const onPointerMove = (event: React.PointerEvent) => {
    const start = dragStart.current;
    const viewport = scrollRef.current;
    if (!start || !viewport) return;
    viewport.scrollLeft = start.scrollLeft - (event.clientX - start.x);
    viewport.scrollTop = start.scrollTop - (event.clientY - start.y);
  };

  const endDrag = (event: React.PointerEvent) => {
    const viewport = scrollRef.current;
    dragStart.current = null;
    setDragging(false);
    try {
      viewport?.releasePointerCapture(event.pointerId);
    } catch {
      /* pointer already inactive */
    }
  };

  const toggleFullscreen = async () => {
    const node = scrollRef.current?.parentElement;
    if (!node) return;
    try {
      if (!document.fullscreenElement) {
        await node.requestFullscreen();
        setFullscreen(true);
      } else {
        await document.exitFullscreen();
        setFullscreen(false);
      }
    } catch {
      /* fullscreen unavailable (iframe permissions) — inline viewer still works */
    }
  };

  return (
    <div className="viewer-shell overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-white/[0.03] px-4 py-3">
        <span className="flex items-center gap-2 text-xs text-gray-400 md:text-sm">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-4 w-4 text-[#a78bfa]"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /><path d="M11 8v6" /><path d="M8 11h6" /></svg>
          نمایشگر تصویر
          <span className="english-font rounded-md bg-white/5 px-1.5 py-0.5 text-[10px] text-gray-400">{Math.round(zoom * 100)}٪</span>
        </span>

        <div className="flex items-center gap-1.5">
          <button type="button" onClick={() => zoomBy(-ZOOM_STEP)} disabled={zoom <= MIN_ZOOM} aria-label="کوچک‌نمایی" title="کوچک‌نمایی" className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/10 text-gray-300 transition-all duration-300 hover:border-white/25 hover:text-white active:scale-95 disabled:cursor-not-allowed disabled:opacity-40">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /><path d="M8 11h6" /></svg>
          </button>
          <button type="button" onClick={fitToScreen} aria-label="اندازه اصلی" title="اندازه اصلی (کلید 0)" className="flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-white/10 px-2.5 text-xs text-gray-300 transition-all duration-300 hover:border-white/25 hover:text-white active:scale-95">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true"><path d="M15 3h6v6" /><path d="M9 21H3v-6" /><path d="M21 3l-7 7" /><path d="M3 21l7-7" /></svg>
            <span className="hidden sm:inline">اندازه اصلی</span>
          </button>
          <button type="button" onClick={() => zoomBy(ZOOM_STEP)} disabled={zoom >= MAX_ZOOM} aria-label="بزرگ‌نمایی" title="بزرگ‌نمایی" className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/10 text-gray-300 transition-all duration-300 hover:border-white/25 hover:text-white active:scale-95 disabled:cursor-not-allowed disabled:opacity-40">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /><path d="M11 8v6" /><path d="M8 11h6" /></svg>
          </button>
          <button type="button" onClick={toggleFullscreen} aria-label={fullscreen ? 'خروج از تمام‌صفحه' : 'نمایش تمام‌صفحه'} title="تمام‌صفحه" className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/10 text-gray-300 transition-all duration-300 hover:border-white/25 hover:text-white active:scale-95">
            {fullscreen ? (
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true"><path d="M8 3v3a2 2 0 0 1-2 2H3" /><path d="M21 8h-3a2 2 0 0 1-2-2V3" /><path d="M3 16h3a2 2 0 0 1 2 2v3" /><path d="M16 21v-3a2 2 0 0 1 2-2h3" /></svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true"><path d="M8 3H5a2 2 0 0 0-2 2v3" /><path d="M21 8V5a2 2 0 0 0-2-2h-3" /><path d="M3 16v3a2 2 0 0 0 2 2h3" /><path d="M16 21h3a2 2 0 0 0 2-2v-3" /></svg>
            )}
          </button>
        </div>
      </div>

      {/* Viewport: scrollbars let long screenshots be inspected vertically */}
      <div
        ref={scrollRef}
        role="application"
        tabIndex={0}
        aria-label={`نمایشگر بزرگ ${alt}`}
        onKeyDown={onKeyDown}
        onWheel={onWheel}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        className={`viewer-viewport relative h-[320px] overflow-auto overscroll-contain bg-[#0b1020] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6366f1]/60 md:h-[460px] lg:h-[560px] ${dragging ? 'cursor-grabbing select-none' : 'cursor-grab'}`}
      >
        {/* Checkerboard hint of the native resolution behind the scaled image */}
        <img
          src={src}
          alt={alt}
          draggable={false}
          width={1672}
          height={941}
          style={{ width: `${zoom * 100}%`, height: 'auto' }}
          className="viewer-img mx-auto block max-w-none origin-top"
        />
      </div>

      <p className="border-t border-white/10 bg-white/[0.03] px-4 py-2.5 text-center text-[11px] text-gray-500 md:text-xs">
        برای بزرگ‌نمایی Ctrl + چرخ ماوس را بچرخانید • برای جابه‌جایی تصویر بزرگ‌شده بکشید • کلیدهای + و − و 0
      </p>
    </div>
  );
}
