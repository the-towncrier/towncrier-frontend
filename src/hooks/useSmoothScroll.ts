import { useEffect } from 'react';
import Lenis from 'lenis';

/**
 * Gentle, controlled smooth scrolling for story pages. Native scroll events still fire,
 * so framer-motion `useScroll` and scroll restoration keep working. Off for reduced motion.
 */
export function useSmoothScroll(resetKey?: string) {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    
    // On touchscreens/mobile devices, native momentum scrolling is smoother, hardware-accelerated,
    // and prevents frame drops or scrolling hangs.
    const isTouch = 'ontouchstart' in window || (typeof navigator !== 'undefined' && navigator.maxTouchPoints > 0);
    if (isTouch) return undefined;

    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 0,
      syncTouch: false,
    });
    (window as any).__towncrier_lenis = lenis;

    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      if ((window as any).__towncrier_lenis === lenis) {
        (window as any).__towncrier_lenis = null;
      }
      lenis.destroy();
    };
  }, [resetKey]);
}