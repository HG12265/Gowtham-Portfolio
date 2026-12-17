import { useEffect, useRef } from 'react';
import { ANIMATION_TOKENS, gsap, useGSAP } from '../config/animation';
import { useMediaQuery } from './useMediaQuery';

const RESTING_ROTATE_X = 2;
const RESTING_ROTATE_Y = -4;

/**
 * Coordinates the Cinematic Developer Workspace one-time GSAP entrance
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
  const hasPlayedEntranceRef = useRef(false);
  const hasFinePointer = useMediaQuery('(hover: hover) and (pointer: fine)');
  const isTabletOrDesktop = useMediaQuery('(min-width: 640px)');
  const enablePointer =
    hasFinePointer && isTabletOrDesktop && !reducedMotion && inView && isPageVisible && !isPaused;

  useGSAP(
    () => {
      const root = workspaceRef.current;
      if (!root || !introComplete) return;

      const backdrop = root.querySelector('[data-ws-backdrop]');
      const layers = root.querySelectorAll('[data-ws-layer]');
      const editor = root.querySelector('[data-ws-editor]');
      const codeLines = root.querySelectorAll('[data-code-line]');
      const floatingItems = root.querySelectorAll('[data-floating-tech]');

      if (reducedMotion || hasPlayedEntranceRef.current) {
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
        onComplete: () => {
          hasPlayedEntranceRef.current = true;
        },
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
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.52,
            stagger: 0.08,
            clearProps: 'transform',
          },
          '-=0.45'
        );
      }

      if (editor) {
        tl.fromTo(
          editor,
          { opacity: 0, y: 18, scale: 0.97 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.6,
            clearProps: 'transform',
          },
          '-=0.42'
        );
      }

      if (codeLines.length) {
        tl.fromTo(
          codeLines,
          { opacity: 0, y: 7 },
          {
            opacity: 1,
            y: 0,
            duration: 0.34,
            stagger: 0.038,
            clearProps: 'transform',
          },
          '-=0.35'
        );
      }

      if (floatingItems.length) {
        tl.fromTo(
          floatingItems,
          { opacity: 0, y: 10, scale: 0.94 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.42,
            stagger: 0.065,
            clearProps: 'transform',
          },
          '-=0.28'
        );
      }
    },
    { scope: workspaceRef, dependencies: [introComplete, reducedMotion] }
  );

  // Fine-pointer perspective with cached bounding rect (zero layout measurement per pointermove).
  useEffect(() => {
    const stage = workspaceRef.current;
    const tiltEl = tiltRef.current;
    if (!tiltEl) return undefined;

    const restX = !reducedMotion && isTabletOrDesktop ? RESTING_ROTATE_X : 0;
    const restY = !reducedMotion && isTabletOrDesktop ? RESTING_ROTATE_Y : 0;
    gsap.set(tiltEl, { rotateX: restX, rotateY: restY });

    if (!stage || !enablePointer) {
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

      rotYTo(restY + clampedX * 3.5);
      rotXTo(restX - clampedY * 3.0);
    };

    const handleLeave = () => {
      cachedRect = null;
      rotXTo(restX);
      rotYTo(restY);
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
      gsap.set(tiltEl, { rotateX: restX, rotateY: restY });
    };
  }, [workspaceRef, tiltRef, enablePointer, isTabletOrDesktop, reducedMotion]);
}
