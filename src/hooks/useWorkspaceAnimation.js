import { useEffect } from 'react';
import { ANIMATION_TOKENS, gsap, useGSAP } from '../config/animation';
import { useMediaQuery } from './useMediaQuery';

/**
 * Coordinates the Cinematic Developer Workspace entrance choreography
 * and lightweight fine-pointer 3D perspective (without per-frame DOM reads).
 */
export function useWorkspaceAnimation({
  workspaceRef,
  tiltRef,
  introComplete,
  reducedMotion,
  inView,
  isPageVisible,
  isPaused,
}) {
  const hasFinePointer = useMediaQuery('(hover: hover) and (pointer: fine)');
  const enablePointer =
    hasFinePointer && !reducedMotion && inView && isPageVisible && !isPaused;

  useGSAP(
    () => {
      const root = workspaceRef.current;
      if (!root || !introComplete) return;

      const backdrop = root.querySelector('[data-ws-backdrop]');
      const layers = root.querySelectorAll('[data-ws-layer]');
      const editor = root.querySelector('[data-ws-editor]');
      const codeLines = root.querySelectorAll('[data-code-line]');
      const floatingItems = root.querySelectorAll('[data-floating-tech]');

      if (reducedMotion) {
        gsap.set([backdrop, layers, editor, codeLines, floatingItems], {
          opacity: 1,
          y: 0,
          scale: 1,
          clearProps: 'transform',
        });
        return;
      }

      const tl = gsap.timeline({
        defaults: { ease: ANIMATION_TOKENS.easings.cinematic },
      });

      if (backdrop) {
        tl.fromTo(
          backdrop,
          { opacity: 0, scale: 0.94 },
          { opacity: 1, scale: 1, duration: 0.65, clearProps: 'transform' }
        );
      }

      if (layers.length) {
        tl.fromTo(
          layers,
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            stagger: 0.08,
            clearProps: 'transform',
          },
          '-=0.45'
        );
      }

      if (editor) {
        tl.fromTo(
          editor,
          { opacity: 0, y: 20, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.62,
            clearProps: 'transform',
          },
          '-=0.42'
        );
      }

      if (codeLines.length) {
        tl.fromTo(
          codeLines,
          { opacity: 0, y: 8 },
          {
            opacity: 1,
            y: 0,
            duration: 0.36,
            stagger: 0.04,
            clearProps: 'transform',
          },
          '-=0.35'
        );
      }

      if (floatingItems.length) {
        tl.fromTo(
          floatingItems,
          { opacity: 0, y: 12, scale: 0.94 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.45,
            stagger: 0.07,
            clearProps: 'transform',
          },
          '-=0.3'
        );
      }
    },
    { scope: workspaceRef, dependencies: [introComplete, reducedMotion] }
  );

  // Fine-pointer perspective with cached bounding rect (zero layout measurement per pointermove).
  useEffect(() => {
    const stage = workspaceRef.current;
    const tiltEl = tiltRef.current;

    if (!stage || !tiltEl || !enablePointer) {
      if (tiltEl) {
        gsap.set(tiltEl, { rotateX: 0, rotateY: 0 });
      }
      return undefined;
    }

    let cachedRect = null;

    const rotXTo = gsap.quickTo(tiltEl, 'rotateX', {
      duration: 0.55,
      ease: 'power3.out',
    });
    const rotYTo = gsap.quickTo(tiltEl, 'rotateY', {
      duration: 0.55,
      ease: 'power3.out',
    });

    const handleEnter = () => {
      cachedRect = stage.getBoundingClientRect();
    };

    const handleResize = () => {
      cachedRect = null;
    };

    const handleMove = (event) => {
      if (!cachedRect) {
        cachedRect = stage.getBoundingClientRect();
      }
      if (!cachedRect.width || !cachedRect.height) return;

      const nx = ((event.clientX - cachedRect.left) / cachedRect.width - 0.5) * 2;
      const ny = ((event.clientY - cachedRect.top) / cachedRect.height - 0.5) * 2;
      const clampedX = Math.max(-1, Math.min(1, nx));
      const clampedY = Math.max(-1, Math.min(1, ny));

      rotYTo(clampedX * 4);
      rotXTo(-clampedY * 3.5);
    };

    const handleLeave = () => {
      cachedRect = null;
      rotXTo(0);
      rotYTo(0);
    };

    stage.addEventListener('pointerenter', handleEnter, { passive: true });
    stage.addEventListener('pointermove', handleMove, { passive: true });
    stage.addEventListener('pointerleave', handleLeave, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      stage.removeEventListener('pointerenter', handleEnter);
      stage.removeEventListener('pointermove', handleMove);
      stage.removeEventListener('pointerleave', handleLeave);
      window.removeEventListener('resize', handleResize);
      gsap.set(tiltEl, { rotateX: 0, rotateY: 0 });
    };
  }, [workspaceRef, tiltRef, enablePointer]);
}
