import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Lenis from 'lenis';
import {
  LENIS_OPTIONS,
  ScrollTrigger,
  gsap,
  registerAnimationPlugins,
} from '../config/animation';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { getGraphicsCapability } from '../utils/webgl';
import { MotionContext } from './motion-context';

registerAnimationPlugins();

/**
 * Coordinates Lenis smooth scroll with GSAP ScrollTrigger on a single RAF ticker
 * to prevent duplicate requestAnimationFrame loops and preserve accessibility.
 */
export function MotionProvider({ children }) {
  const reducedMotion = useReducedMotion();
  const lenisRef = useRef(null);
  const [graphicsCapability] = useState(() => getGraphicsCapability(false));

  useEffect(() => {
    if (typeof window === 'undefined') {
      return undefined;
    }

    // Respect prefers-reduced-motion by disabling smooth wheel interpolation.
    if (reducedMotion) {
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
  }, [reducedMotion]);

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

      if (lenisRef.current && !reducedMotion) {
        lenisRef.current.scrollTo(element, { offset: -16, ...options });
      } else {
        element.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
      }
    },
    [reducedMotion]
  );

  const getLenis = useCallback(() => lenisRef.current, []);

  const effectiveGraphics = useMemo(
    () => ({
      ...graphicsCapability,
      tier: !graphicsCapability.supported
        ? 'fallback'
        : reducedMotion || !graphicsCapability.shouldEnable3D
          ? 'reduced'
          : 'full',
    }),
    [graphicsCapability, reducedMotion]
  );

  const value = useMemo(
    () => ({
      getLenis,
      scrollTo,
      reducedMotion,
      graphics: effectiveGraphics,
    }),
    [getLenis, scrollTo, reducedMotion, effectiveGraphics]
  );

  return (
    <MotionContext.Provider value={value}>{children}</MotionContext.Provider>
  );
}
