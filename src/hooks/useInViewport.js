import { useEffect, useState } from 'react';

/**
 * Observes whether a target element ref is currently intersecting the viewport.
 * Used to suspend expensive 3D rendering when the hero is scrolled offscreen.
 */
export function useInViewport(targetRef, options = {}) {
  const { rootMargin = '120px 0px', threshold = 0.02 } = options;
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const element = targetRef?.current;
    if (!element || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { rootMargin, threshold }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [targetRef, rootMargin, threshold]);

  return inView;
}
