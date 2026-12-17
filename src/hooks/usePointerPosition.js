import { useEffect, useRef } from 'react';
import { useMediaQuery } from './useMediaQuery';
import { useReducedMotion } from './useReducedMotion';

/**
 * Tracks normalized pointer coordinates ([-1, 1]) and viewport percentages
 * into a stable ref without triggering React rerenders.
 * Automatically disabled on touch/coarse-pointer devices or under reduced motion.
 */
export function usePointerPosition() {
  const reducedMotion = useReducedMotion();
  const hasFinePointer = useMediaQuery('(hover: hover) and (pointer: fine)');
  const enabled = hasFinePointer && !reducedMotion;

  const pointerRef = useRef({
    x: 0,
    y: 0,
    viewportX: 50,
    viewportY: 45,
    active: false,
  });

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') {
      pointerRef.current.x = 0;
      pointerRef.current.y = 0;
      pointerRef.current.active = false;
      return undefined;
    }

    const handlePointerMove = (event) => {
      const width = window.innerWidth || 1;
      const height = window.innerHeight || 1;
      const nx = (event.clientX / width) * 2 - 1;
      const ny = -(event.clientY / height) * 2 + 1;

      pointerRef.current.x = Math.max(-1, Math.min(1, nx));
      pointerRef.current.y = Math.max(-1, Math.min(1, ny));
      pointerRef.current.viewportX = (event.clientX / width) * 100;
      pointerRef.current.viewportY = (event.clientY / height) * 100;
      pointerRef.current.active = true;
    };

    const resetPointer = () => {
      pointerRef.current.x = 0;
      pointerRef.current.y = 0;
      pointerRef.current.active = false;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', resetPointer);
    window.addEventListener('blur', resetPointer);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', resetPointer);
      window.removeEventListener('blur', resetPointer);
    };
  }, [enabled]);

  return { pointerRef, enabled };
}
