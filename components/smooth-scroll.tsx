'use client';

import { useEffect } from 'react';
import { usePrefersReducedMotion } from '@/lib/use-reduced-motion';
import 'lenis/dist/lenis.css';

export function SmoothScroll() {
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const touch = window.matchMedia('(pointer: coarse)').matches;
    if (reduced || touch) return;

    let alive = true;
    let destroy: (() => void) | null = null;

    (async () => {
      const [{ default: Lenis }, { default: gsap }, { ScrollTrigger }] = await Promise.all([
        import('lenis'),
        import('gsap'),
        import('gsap/ScrollTrigger'),
      ]);
      if (!alive) return;

      gsap.registerPlugin(ScrollTrigger);
      const lenis = new Lenis({ duration: 1.05, smoothWheel: true });
      lenis.on('scroll', ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      destroy = () => {
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    })();

    return () => {
      alive = false;
      destroy?.();
    };
  }, [reduced]);

  return null;
}
