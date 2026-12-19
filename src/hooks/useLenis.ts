import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Synchronized desktop smooth scrolling with Lenis + GSAP ScrollTrigger.
 * Automatically disables smooth-wheel hijacking on touch/coarse devices and
 * responds dynamically to prefers-reduced-motion changes.
 */
export function useLenis(): void {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointerQuery = window.matchMedia('(pointer: coarse)');

    let lenis: Lenis | null = null;
    let rafId = 0;

    const destroyLenis = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      if (lenis) {
        lenis.destroy();
        lenis = null;
      }
    };

    const handleScrollTopEvent = () => {
      if (lenis) {
        lenis.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
      ScrollTrigger.refresh();
    };

    const syncMode = () => {
      destroyLenis();
      if (motionQuery.matches || pointerQuery.matches || window.innerWidth < 1024) {
        return;
      }

      lenis = new Lenis({
        duration: 0.95,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        syncTouch: false,
      });

      lenis.on('scroll', ScrollTrigger.update);

      const raf = (time: number) => {
        if (!lenis) return;
        lenis.raf(time);
        rafId = window.requestAnimationFrame(raf);
      };
      rafId = window.requestAnimationFrame(raf);
    };

    syncMode();

    motionQuery.addEventListener('change', syncMode);
    pointerQuery.addEventListener('change', syncMode);
    window.addEventListener('resize', syncMode, { passive: true });
    window.addEventListener('app:scroll-top', handleScrollTopEvent);

    return () => {
      motionQuery.removeEventListener('change', syncMode);
      pointerQuery.removeEventListener('change', syncMode);
      window.removeEventListener('resize', syncMode);
      window.removeEventListener('app:scroll-top', handleScrollTopEvent);
      destroyLenis();
    };
  }, []);
}
