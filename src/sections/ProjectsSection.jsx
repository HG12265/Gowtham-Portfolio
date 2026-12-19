import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, RefreshCw } from 'lucide-react';
import { gsap, useGSAP } from '../config/animation';
import { PROJECTS, resolveProjectAsset } from '../data/projects';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { useMotion } from '../hooks/useMotion';

const SWIPE_THRESHOLD = 45;

/**
 * Phase 05.4 — Cinema Reel V3 (Enhanced Motion).
 * Perspective 3-cover reel with:
 * - Masked viewport entrance + subtle scroll-linked header/pool parallax
 * - Directional 3D perspective transitions across active & receding frames
 * - Fine-pointer 3D tilt + specular sheen sweep on the active centre cover
 * - Calm ambient breathing float (pauses on hover & reduced motion)
 * - Staggered title-card transitions for meta, title, summary & CTA
 * - Shared-element View Transition into CaseStudyPage
 */
export function ProjectsSection({
  activeIndex = 0,
  onActiveIndexChange,
  onOpenCaseStudy,
  ctaButtonRef,
}) {
  const sectionRef = useRef(null);
  const centerBtnRef = useRef(null);
  const stageRef = useRef(null);
  const sheenRef = useRef(null);
  const hasSwitchedRef = useRef(false);
  const swipeRef = useRef({ active: false, startX: 0, startY: 0, didSwipe: false });

  const { reducedMotion } = useMotion();
  const hasFinePointer = useMediaQuery('(hover: hover) and (pointer: fine)');
  const enableTilt = hasFinePointer && !reducedMotion;

  const [failedCovers, setFailedCovers] = useState({});
  const [attemptMap, setAttemptMap] = useState({});
  const [slideDir, setSlideDir] = useState(1);
  const [poolState, setPoolState] = useState(() => ({
    a: PROJECTS[activeIndex]?.accentPool || PROJECTS[0].accentPool,
    b: PROJECTS[activeIndex]?.accentPool || PROJECTS[0].accentPool,
    showA: true,
  }));

  const total = PROJECTS.length;
  const safeIndex = ((activeIndex % total) + total) % total;
  const prevIndex = (safeIndex - 1 + total) % total;
  const nextIndex = (safeIndex + 1) % total;

  const activeProject = PROJECTS[safeIndex];
  const prevProject = PROJECTS[prevIndex];
  const nextProject = PROJECTS[nextIndex];

  // One-time V3 entrance reveal + subtle scroll-linked parallax on pool & header.
  useGSAP(
    () => {
      const root = sectionRef.current;
      if (!root) return;

      const headingMask = root.querySelector('[data-reel-heading-line]');
      const centerFrame = root.querySelector('[data-reel-center]');
      const sideFrames = root.querySelectorAll('[data-reel-side]');
      const infoItems = root.querySelectorAll('[data-reel-info-item]');
      const header = root.querySelector('[data-reel-header]');

      if (reducedMotion) {
        gsap.set([headingMask, centerFrame, sideFrames, infoItems], {
          opacity: 1,
          y: 0,
          yPercent: 0,
          scale: 1,
          clearProps: 'transform',
        });
        return;
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: 'top 84%',
          once: true,
        },
      });

      if (headingMask) {
        tl.fromTo(
          headingMask,
          { yPercent: 108, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.48,
            ease: 'power3.out',
            clearProps: 'transform',
          },
          0
        );
      }

      if (centerFrame) {
        tl.fromTo(
          centerFrame,
          { scale: 0.9, y: 24, opacity: 0 },
          {
            scale: 1,
            y: 0,
            opacity: 1,
            duration: 0.72,
            ease: 'power4.out',
            clearProps: 'transform',
          },
          0.08
        );
      }

      if (sideFrames.length) {
        tl.fromTo(
          sideFrames,
          { opacity: 0, scale: 0.74, y: 16 },
          {
            opacity: 0.5,
            scale: 0.82,
            y: 0,
            duration: 0.65,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          0.18
        );
      }

      if (infoItems.length) {
        tl.fromTo(
          infoItems,
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.46,
            stagger: 0.06,
            ease: 'power3.out',
            clearProps: 'transform',
          },
          0.22
        );
      }

      if (header) {
        gsap.to(header, {
          y: -14,
          ease: 'none',
          scrollTrigger: {
            trigger: root,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        });
      }
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  // Expressive directional 3D slide + staggered title-card transition on switch.
  useEffect(() => {
    if (!hasSwitchedRef.current) return undefined;
    const root = sectionRef.current;
    if (!root || reducedMotion) return undefined;

    const centerImg = root.querySelector('[data-reel-center-img]');
    const sidePrev = root.querySelector('.cn-reel-prev');
    const sideNext = root.querySelector('.cn-reel-next');
    const infoItems = root.querySelectorAll('[data-reel-info-item]');

    const tl = gsap.timeline();

    if (centerImg) {
      tl.fromTo(
        centerImg,
        {
          opacity: 0.32,
          scale: 0.88,
          x: slideDir >= 0 ? 58 : -58,
          rotationY: slideDir >= 0 ? -20 : 20,
        },
        {
          opacity: 1,
          scale: 1,
          x: 0,
          rotationY: 0,
          duration: 0.62,
          ease: 'power4.out',
          clearProps: 'transform',
        },
        0
      );
    }

    if (sidePrev) {
      tl.fromTo(
        sidePrev,
        { x: slideDir >= 0 ? 18 : -24, opacity: 0.25 },
        { x: 0, opacity: 0.5, duration: 0.5, ease: 'power3.out', clearProps: 'x,opacity' },
        0.04
      );
    }

    if (sideNext) {
      tl.fromTo(
        sideNext,
        { x: slideDir >= 0 ? 24 : -18, opacity: 0.25 },
        { x: 0, opacity: 0.5, duration: 0.5, ease: 'power3.out', clearProps: 'x,opacity' },
        0.04
      );
    }

    if (infoItems.length) {
      tl.fromTo(
        infoItems,
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.4,
          stagger: 0.045,
          ease: 'power3.out',
          clearProps: 'transform',
        },
        0.06
      );
    }

    return () => {
      tl.kill();
    };
  }, [safeIndex, slideDir, reducedMotion]);

  // Fine-pointer 3D tilt + specular sheen across the active cover (zero React rerenders).
  useEffect(() => {
    const btn = centerBtnRef.current;
    const sheen = sheenRef.current;
    if (!btn || !enableTilt) return undefined;

    let cachedRect = null;
    const rotXTo = gsap.quickTo(btn, 'rotationX', { duration: 0.48, ease: 'power3.out' });
    const rotYTo = gsap.quickTo(btn, 'rotationY', { duration: 0.48, ease: 'power3.out' });
    const sheenXTo = sheen
      ? gsap.quickTo(sheen, 'xPercent', { duration: 0.5, ease: 'power3.out' })
      : null;

    const handleEnter = () => {
      cachedRect = btn.getBoundingClientRect();
      btn.classList.add('is-tilting');
    };

    const handleMove = (event) => {
      if (!cachedRect) cachedRect = btn.getBoundingClientRect();
      if (!cachedRect.width || !cachedRect.height) return;

      const nx = ((event.clientX - cachedRect.left) / cachedRect.width - 0.5) * 2;
      const ny = ((event.clientY - cachedRect.top) / cachedRect.height - 0.5) * 2;
      const cx = Math.max(-1, Math.min(1, nx));
      const cy = Math.max(-1, Math.min(1, ny));

      rotYTo(cx * 4.5);
      rotXTo(-cy * 3.5);
      if (sheenXTo) sheenXTo(cx * 40);
    };

    const handleLeave = () => {
      cachedRect = null;
      btn.classList.remove('is-tilting');
      rotXTo(0);
      rotYTo(0);
      if (sheenXTo) sheenXTo(-120);
    };

    const handleResize = () => {
      cachedRect = null;
    };

    btn.addEventListener('pointerenter', handleEnter, { passive: true });
    btn.addEventListener('pointermove', handleMove, { passive: true });
    btn.addEventListener('pointerleave', handleLeave, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      btn.removeEventListener('pointerenter', handleEnter);
      btn.removeEventListener('pointermove', handleMove);
      btn.removeEventListener('pointerleave', handleLeave);
      window.removeEventListener('resize', handleResize);
      btn.classList.remove('is-tilting');
      gsap.set(btn, { rotationX: 0, rotationY: 0 });
    };
  }, [enableTilt]);

  const selectIndex = useCallback(
    (idx, explicitDir = null) => {
      const wrapped = ((idx % total) + total) % total;
      if (wrapped === safeIndex) return;
      hasSwitchedRef.current = true;
      const inferredDir = explicitDir ?? (idx > safeIndex ? 1 : -1);
      setSlideDir(inferredDir);
      const nextColor = PROJECTS[wrapped].accentPool;
      setPoolState((prev) =>
        prev.showA
          ? { ...prev, b: nextColor, showA: false }
          : { ...prev, a: nextColor, showA: true }
      );
      onActiveIndexChange?.(wrapped);
    },
    [onActiveIndexChange, safeIndex, total]
  );

  const goPrev = useCallback(() => selectIndex(safeIndex - 1, -1), [selectIndex, safeIndex]);
  const goNext = useCallback(() => selectIndex(safeIndex + 1, 1), [selectIndex, safeIndex]);

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goPrev();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      goNext();
    }
  };

  const handlePointerDown = (event) => {
    if (event.pointerType === 'mouse') return;
    swipeRef.current = {
      active: true,
      startX: event.clientX,
      startY: event.clientY,
      didSwipe: false,
    };
  };

  const handlePointerUp = (event) => {
    if (!swipeRef.current.active) return;
    const dx = event.clientX - swipeRef.current.startX;
    const dy = event.clientY - swipeRef.current.startY;
    swipeRef.current.active = false;
    if (Math.abs(dx) >= SWIPE_THRESHOLD && Math.abs(dx) > Math.abs(dy) * 1.25) {
      swipeRef.current.didSwipe = true;
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  const handleActiveCoverClick = (event) => {
    if (swipeRef.current.didSwipe) {
      event.preventDefault();
      swipeRef.current.didSwipe = false;
      return;
    }
    onOpenCaseStudy?.(activeProject, event.currentTarget);
  };

  const renderSlideImg = (project, isActive) => {
    const attempt = attemptMap[project.id] || 0;
    const key = `${project.id}:${attempt}`;
    const src = resolveProjectAsset(project.images[0]);
    const isFailed = Boolean(failedCovers[key]);

    if (isFailed) {
      return (
        <span className="cn-reel-error">
          <span>Preview unavailable</span>
          {isActive && (
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                setFailedCovers((prev) => ({ ...prev, [key]: false }));
                setAttemptMap((prev) => ({ ...prev, [project.id]: attempt + 1 }));
              }}
              className="cn-reel-retry"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Retry</span>
            </button>
          )}
        </span>
      );
    }

    return (
      <img
        key={key}
        data-reel-center-img={isActive ? 'true' : undefined}
        src={src}
        alt={isActive ? `${project.fullTitle} — ${project.captions[0]}` : ''}
        width={1600}
        height={1000}
        loading={isActive && safeIndex === 0 ? 'eager' : 'lazy'}
        decoding="async"
        onError={() => setFailedCovers((prev) => ({ ...prev, [key]: true }))}
        className={`cn-reel-img${isActive ? ' cn-vt-hero' : ''}`}
      />
    );
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      aria-labelledby="projects-heading"
      onKeyDown={handleKeyDown}
      className="cn-reel-section relative z-10"
    >
      {/* Dual static ambient colour pools for smooth crossfade */}
      <div
        className="cn-reel-pool"
        aria-hidden="true"
        style={{
          '--reel-accent': poolState.a,
          opacity: poolState.showA ? 1 : 0,
        }}
      />
      <div
        className="cn-reel-pool"
        aria-hidden="true"
        style={{
          '--reel-accent': poolState.b,
          opacity: poolState.showA ? 0 : 1,
        }}
      />

      <div className="cn-reel-inner">
        {/* Compact Masked Heading */}
        <header data-reel-header className="cn-reel-header">
          <h2 id="projects-heading" className="cn-reel-heading">
            <span className="cn-reel-heading-mask">
              <span data-reel-heading-line className="inline-block">
                Selected work<span className="text-[var(--color-cherry-red)]">.</span>
              </span>
            </span>
          </h2>
        </header>

        {/* Perspective 3-Cover Cinema Stage */}
        <div
          ref={stageRef}
          className="cn-reel-stage-wrap"
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => {
            swipeRef.current.active = false;
            swipeRef.current.didSwipe = false;
          }}
        >
          <div className="cn-reel-track">
            {/* Previous Receding Cover */}
            <button
              type="button"
              data-reel-side
              onClick={goPrev}
              aria-label={`Select previous project: ${prevProject.title}`}
              className="cn-reel-slide cn-reel-side cn-reel-prev"
            >
              {renderSlideImg(prevProject, false)}
            </button>

            {/* Active Centre 16:10 Screen (Tilt + Ambient Float + Sheen) */}
            <div className="cn-reel-center-float">
              <button
                ref={centerBtnRef}
                type="button"
                data-reel-center
                onClick={handleActiveCoverClick}
                aria-label={`View case study for ${activeProject.fullTitle}`}
                className="cn-reel-slide cn-reel-center"
              >
                {renderSlideImg(activeProject, true)}
                <span ref={sheenRef} className="cn-reel-sheen" aria-hidden="true" />
              </button>
            </div>

            {/* Next Receding Cover */}
            <button
              type="button"
              data-reel-side
              onClick={goNext}
              aria-label={`Select next project: ${nextProject.title}`}
              className="cn-reel-slide cn-reel-side cn-reel-next"
            >
              {renderSlideImg(nextProject, false)}
            </button>
          </div>

          {/* Mid-height Round Arrow Controls */}
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous project"
            className="cn-reel-arrow cn-reel-arrow-left"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next project"
            className="cn-reel-arrow cn-reel-arrow-right"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Polite Live Announcement */}
        <div className="sr-only" aria-live="polite" aria-atomic="true">
          Project {activeProject.index} of {total}: {activeProject.fullTitle}
        </div>

        {/* Active Project Meta & Primary Action */}
        <div data-reel-info className="cn-reel-info">
          <p data-reel-info-item className="cn-reel-meta">
            <span className="cn-reel-index">
              {activeProject.index} / {String(total).padStart(2, '0')}
            </span>
            <span aria-hidden="true">·</span>
            <span>{activeProject.category}</span>
            <span aria-hidden="true">·</span>
            <span>{activeProject.role}</span>
          </p>

          <h3 data-reel-info-item className="cn-reel-title">
            {activeProject.title}
          </h3>
          <p data-reel-info-item className="cn-reel-summary">
            {activeProject.summary}
          </p>

          <div data-reel-info-item className="cn-reel-cta-row">
            <button
              ref={ctaButtonRef}
              type="button"
              onClick={(event) => onOpenCaseStudy?.(activeProject, event.currentTarget)}
              className="cn-reel-cta group"
            >
              <span className="relative z-10">View case study</span>
              <ArrowRight
                className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </div>

          {/* 10 Clickable Progress Marks */}
          <div
            role="group"
            aria-label="Select project"
            className="cn-reel-marks"
          >
            {PROJECTS.map((project, idx) => {
              const isCurrent = idx === safeIndex;
              return (
                <button
                  key={project.id}
                  type="button"
                  aria-current={isCurrent ? 'true' : undefined}
                  aria-label={`Project ${project.index}: ${project.title}`}
                  onClick={() => selectIndex(idx)}
                  className={`cn-reel-mark${isCurrent ? ' is-active' : ''}`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
