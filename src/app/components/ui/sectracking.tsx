"use client";
import { useEffect } from 'react';

export const useScrollSpy = (sectionIds: string[]) => {
  useEffect(() => {
    let observer: IntersectionObserver | null = null;

    const applyActive = (id: string) => {
      const linkSpan = document.querySelector<HTMLSpanElement>(`#link-${id}`);
      const linkMenuSpan = document.querySelector<HTMLSpanElement>(`#menu-link-${id}`);

      // Only touch scroll-spy-owned spans (id="link-*"/"menu-link-*");
      // a bare `nav a span` would also strip gradients from the brand mark.
      document.querySelectorAll<HTMLSpanElement>('nav a span[id]').forEach((el) => {
        el.classList.remove(
          'bg-gradient-to-l',
          'from-[#6366f1]',
          'to-[#a855f7]',
          'bg-clip-text',
          'text-transparent'
        );
      });

      // Active pill follows the gradient text on the matching link.
      document.querySelectorAll<HTMLAnchorElement>('nav a').forEach((el) => {
        el.classList.remove('nav-active');
      });

      if (linkSpan) {
        linkSpan.classList.add(
          'bg-gradient-to-l',
          'from-[#6366f1]',
          'to-[#a855f7]',
          'bg-clip-text',
          'text-transparent'
        );
        linkSpan.closest('a')?.classList.add('nav-active');
      }

      if (linkMenuSpan) {
        linkMenuSpan.classList.add(
          'bg-gradient-to-l',
          'from-[#6366f1]',
          'to-[#a855f7]',
          'bg-clip-text',
          'text-transparent'
        );
      }
    };

    const createObserver = () => {
      if (observer) observer.disconnect();

      // A thin band around the viewport's vertical center: a section becomes
      // active while it crosses the band — height-independent, unlike a fixed
      // visibility threshold that tall sections can never satisfy.
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) applyActive(entry.target.id);
          });
        },
        {
          root: null,
          rootMargin: '-45% 0px -50% 0px',
          threshold: 0,
        }
      );

      sectionIds.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer!.observe(el);
      });
    };

    createObserver();

    return () => {
      if (observer) observer.disconnect();
    };
  }, [sectionIds]);
};
