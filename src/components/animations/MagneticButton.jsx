import { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { gsap } from '../../config/animation';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { useMotion } from '../../hooks/useMotion';
import { cn } from '../../utils/cn';
import { Button } from '../common';

/**
 * Primary CTA with restrained magnetic desktop interaction.
 * Outer hit container stays stable while inner surface translates slightly on fine pointers.
 * Disabled cleanly on touch devices and reduced-motion preferences.
 */
export function MagneticButton({
  children,
  onClick,
  className,
  strength = 0.24,
  ...props
}) {
  const { reducedMotion } = useMotion();
  const hasFinePointer = useMediaQuery('(hover: hover) and (pointer: fine)');
  const enableMagnetic = hasFinePointer && !reducedMotion;

  const wrapperRef = useRef(null);
  const innerRef = useRef(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const inner = innerRef.current;

    if (!wrapper || !inner || !enableMagnetic) {
      if (inner) gsap.set(inner, { x: 0, y: 0 });
      return undefined;
    }

    const xTo = gsap.quickTo(inner, 'x', { duration: 0.45, ease: 'power3.out' });
    const yTo = gsap.quickTo(inner, 'y', { duration: 0.45, ease: 'power3.out' });

    const handleMove = (event) => {
      const rect = wrapper.getBoundingClientRect();
      const relX = event.clientX - (rect.left + rect.width / 2);
      const relY = event.clientY - (rect.top + rect.height / 2);
      xTo(Math.max(-12, Math.min(12, relX * strength)));
      yTo(Math.max(-8, Math.min(8, relY * strength)));
    };

    const handleLeave = () => {
      xTo(0);
      yTo(0);
    };

    wrapper.addEventListener('pointermove', handleMove);
    wrapper.addEventListener('pointerleave', handleLeave);

    return () => {
      wrapper.removeEventListener('pointermove', handleMove);
      wrapper.removeEventListener('pointerleave', handleLeave);
    };
  }, [enableMagnetic, strength]);

  return (
    <div ref={wrapperRef} className={cn('inline-block p-1 -m-1', className)}>
      <div ref={innerRef} className="inline-block">
        <Button
          variant="primary"
          size="lg"
          onClick={onClick}
          rightIcon={
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-300 ease-[var(--ease-cinematic)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          }
          className="group shadow-[var(--shadow-cherry-focus)]"
          {...props}
        >
          {children}
        </Button>
      </div>
    </div>
  );
}
