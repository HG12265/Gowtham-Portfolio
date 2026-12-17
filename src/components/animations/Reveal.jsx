import { useRef } from 'react';
import { ANIMATION_TOKENS, useGSAP } from '../../config/animation';
import { useMotion } from '../../hooks/useMotion';
import { animateEntrance, animateScrollReveal } from '../../utils/motion';
import { cn } from '../../utils/cn';

/**
 * Reusable GSAP reveal wrapper with automatic context cleanup and reduced-motion support.
 * Set mode="mount" for above-the-fold entrance, or mode="scroll" for ScrollTrigger reveal.
 */
export function Reveal({
  as: Component = 'div',
  mode = 'mount',
  delay = 0,
  y = 20,
  duration = ANIMATION_TOKENS.durations.base,
  className,
  children,
  ...props
}) {
  const containerRef = useRef(null);
  const { reducedMotion } = useMotion();

  useGSAP(
    () => {
      const el = containerRef.current;
      if (!el) return;

      if (mode === 'scroll') {
        animateScrollReveal(el, el, { y, delay, duration, reducedMotion });
      } else {
        animateEntrance(el, { y, delay, duration, reducedMotion });
      }
    },
    { scope: containerRef, dependencies: [mode, delay, y, duration, reducedMotion] }
  );

  return (
    <Component ref={containerRef} className={cn(className)} {...props}>
      {children}
    </Component>
  );
}
