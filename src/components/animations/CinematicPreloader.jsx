import { useCallback, useEffect, useRef, useState } from 'react';
import { gsap, useGSAP } from '../../config/animation';
import { PORTFOLIO_DATA } from '../../data/portfolioData';
import { useMotion } from '../../hooks/useMotion';
import { INTRO_SESSION_KEY, shouldPlayIntro } from '../../utils/motion';
import { Monogram, MonoLabel } from '../common';

/**
 * Full-screen Crimson Noir preloader.
 * Plays once per browser session, respects prefers-reduced-motion,
 * provides keyboard skip/Escape escape hatch, and never locks scroll indefinitely.
 */
export function CinematicPreloader({ onComplete }) {
  const { reducedMotion } = useMotion();
  const [isActive, setIsActive] = useState(() => shouldPlayIntro(reducedMotion));
  const [sequencePercent, setSequencePercent] = useState(0);

  const overlayRef = useRef(null);
  const monogramRef = useRef(null);
  const accentLineRef = useRef(null);
  const progressBarRef = useRef(null);
  const metaRef = useRef(null);
  const completedRef = useRef(false);
  const timelineRef = useRef(null);

  const finishIntro = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;

    try {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, '1');
    } catch {
      // Ignore storage errors in restricted browsing contexts.
    }

    document.body.style.overflow = '';
    setIsActive(false);

    if (typeof onComplete === 'function') {
      onComplete();
    }

    const mainEl = document.getElementById('main-content');
    if (mainEl && document.activeElement?.closest('[data-preloader-root]')) {
      mainEl.focus({ preventScroll: true });
    }
  }, [onComplete]);

  const handleSkip = useCallback(() => {
    if (completedRef.current) return;
    if (timelineRef.current) {
      timelineRef.current.kill();
    }
    if (!overlayRef.current || reducedMotion) {
      finishIntro();
      return;
    }

    gsap.to(overlayRef.current, {
      yPercent: -100,
      duration: 0.35,
      ease: 'power3.inOut',
      onComplete: finishIntro,
    });
  }, [finishIntro, reducedMotion]);

  // Lock body scroll only while preloader is active, with guaranteed cleanup & failsafe timeout.
  useEffect(() => {
    if (!isActive) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        handleSkip();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    // Failsafe escape timer so stalled environments never trap the user.
    const failsafeId = window.setTimeout(() => {
      finishIntro();
    }, 2600);

    return () => {
      window.clearTimeout(failsafeId);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isActive, finishIntro, handleSkip]);

  useGSAP(
    () => {
      if (!isActive || !overlayRef.current) return;

      const counter = { value: 0 };
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
      });
      timelineRef.current = tl;

      tl.fromTo(
        monogramRef.current,
        { y: 18, opacity: 0, scale: 0.94 },
        { y: 0, opacity: 1, scale: 1, duration: 0.45 }
      )
        .fromTo(
          metaRef.current,
          { y: 10, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.32 },
          '-=0.22'
        )
        .fromTo(
          accentLineRef.current,
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 1, duration: 0.45, transformOrigin: 'left center' },
          '-=0.25'
        )
        .fromTo(
          progressBarRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.65, ease: 'power2.inOut', transformOrigin: 'left center' },
          '-=0.35'
        )
        .to(
          counter,
          {
            value: 100,
            duration: 0.65,
            ease: 'power2.inOut',
            onUpdate: () => setSequencePercent(Math.round(counter.value)),
          },
          '<'
        )
        .to(
          [monogramRef.current, metaRef.current, accentLineRef.current],
          { opacity: 0, y: -10, duration: 0.24, ease: 'power2.in' },
          '+=0.08'
        )
        .to(overlayRef.current, {
          yPercent: -100,
          duration: 0.52,
          ease: 'power4.inOut',
          onStart: () => {
            if (typeof onComplete === 'function' && !completedRef.current) {
              completedRef.current = true;
              try {
                window.sessionStorage.setItem(INTRO_SESSION_KEY, '1');
              } catch {
                // Ignore storage errors.
              }
              document.body.style.overflow = '';
              onComplete();
            }
          },
          onComplete: () => {
            setIsActive(false);
          },
        });
    },
    { scope: overlayRef, dependencies: [isActive] }
  );

  if (!isActive) {
    return null;
  }

  return (
    <div
      ref={overlayRef}
      data-preloader-root
      role="dialog"
      aria-modal="true"
      aria-label="Exhibition intro sequence"
      className="fixed inset-0 z-[var(--z-preloader)] flex flex-col justify-between bg-[var(--color-jet-black)] px-6 py-8 sm:px-10 sm:py-10"
    >
      {/* Subtle cherry-red studio wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(210, 4, 45, 0.14) 0%, rgba(144, 0, 31, 0.04) 36%, transparent 66%)',
        }}
      />

      {/* Top Metadata Strip */}
      <div className="relative z-10 flex items-center justify-between gap-4">
        <MonoLabel tone="muted">{PORTFOLIO_DATA.preloader.label}</MonoLabel>
        <button
          type="button"
          onClick={handleSkip}
          className="min-h-[40px] cursor-pointer rounded-[var(--radius-sm)] border border-[var(--color-muted-border)] bg-[var(--color-elevated-surface)] px-3.5 py-1.5 font-[var(--font-mono)] text-xs tracking-[0.08em] text-[var(--color-secondary-text)] uppercase transition-colors hover:border-[var(--color-cherry-red)] hover:text-[var(--color-primary-text)]"
        >
          {PORTFOLIO_DATA.preloader.skipLabel}
        </button>
      </div>

      {/* Center Monogram & Cherry Accent */}
      <div className="relative z-10 mx-auto flex w-full max-w-xs flex-col items-center text-center">
        <div ref={monogramRef} className="mb-6">
          <Monogram size="lg" className="h-16 w-16 text-3xl" />
        </div>

        <div ref={metaRef} className="mb-4 flex items-center gap-3">
          <MonoLabel tone="primary">GOWTHAM.</MonoLabel>
          <span className="h-1 w-1 rounded-full bg-[var(--color-cherry-red)]" aria-hidden="true" />
          <MonoLabel tone="accent">
            SEQ {String(sequencePercent).padStart(3, '0')}%
          </MonoLabel>
        </div>

        {/* Minimal cherry-red progress hairline */}
        <div
          ref={accentLineRef}
          className="relative h-[2px] w-48 overflow-hidden rounded-full bg-[var(--color-smoke-gray)]"
        >
          <div
            ref={progressBarRef}
            className="h-full w-full bg-[var(--color-cherry-red)]"
          />
        </div>
      </div>

      {/* Bottom Status */}
      <div className="relative z-10 flex items-center justify-between text-xs">
        <MonoLabel tone="muted">{PORTFOLIO_DATA.brand.editionLabel}</MonoLabel>
        <MonoLabel tone="muted">{PORTFOLIO_DATA.preloader.statusReady}</MonoLabel>
      </div>
    </div>
  );
}
