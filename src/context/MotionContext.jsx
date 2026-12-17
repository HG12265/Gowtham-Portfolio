import { useCallback, useEffect, useMemo, useRef } from 'react';
import Lenis from 'lenis';
import {
  LENIS_OPTIONS,
  ScrollTrigger,
  gsap,
  registerAnimationPlugins,
} from '../config/animation';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { MotionContext } from './motion-context';

registerAnimationPlugins();

function isConstrainedDevice() {
  if (typeof navigator === 'undefined') return false;
  const lowCores =
    typeof navigator.hardwareConcurrency === 'number' &&
    navigator.hardwareConcurrency <= 2;
  const lowMemory =
    typeof navigator.deviceMemory === 'number' && navigator.deviceMemory <= 2;
  return lowCores || lowMemory;
}

/**
 * Coordinates Lenis smooth scroll with GSAP ScrollTrigger on a single RAF ticker
 * without initializing WebGL or duplicate animation loops.
 * Falls back cleanly to native scrolling under reduced motion or constrained hardware.
 */
export function MotionProvider({ children }) {
  const reducedMotion = useReducedMotion();
  const lenisRef = useRef(null);
  const shouldDisableSmoothScroll = reducedMotion || isConstrainedDevice();

  useEffect(() => {
    if (typeof window === 'undefined') {
      return undefined;
    }

    if (shouldDisableSmoothScroll) {
      lenisRef.current = null;
      ScrollTrigger.refresh();
      return undefined;
    }

    const lenis = new Lenis(LENIS_OPTIONS);
    lenisRef.current = lenis;

    const handleLenisScroll = () => {
      ScrollTrigger.update();
    };

    lenis.on('scroll', handleLenisScroll);

    const updateLenis = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateLenis);
      lenis.off('scroll', handleLenisScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [shouldDisableSmoothScroll]);

  const scrollTo = useCallback(
    (target, options = {}) => {
      const resolvedSelector =
        target === '#next-chapter' && !document.querySelector('#next-chapter')
          ? '#about'
          : target;
      const element =
        typeof resolvedSelector === 'string'
          ? document.querySelector(resolvedSelector)
          : resolvedSelector;
      if (!element) return;

      if (lenisRef.current && !shouldDisableSmoothScroll) {
        lenisRef.current.scrollTo(element, { offset: -16, ...options });
      } else {
        element.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
      }
    },
    [reducedMotion, shouldDisableSmoothScroll]
  );

  const getLenis = useCallback(() => lenisRef.current, []);

  const value = useMemo(
    () => ({
      getLenis,
      scrollTo,
      reducedMotion,
    }),
    [getLenis, scrollTo, reducedMotion]
  );

  return (
    <MotionContext.Provider value={value}>{children}</MotionContext.Provider>
  );
}
