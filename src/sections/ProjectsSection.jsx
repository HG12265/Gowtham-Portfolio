import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, RefreshCw } from 'lucide-react';
import { gsap, useGSAP } from '../config/animation';
import { PROJECTS, resolveProjectAsset } from '../data/projects';
import { useMotion } from '../hooks/useMotion';

const SWIPE_THRESHOLD = 45;

/**
 * Phase 05.4 — Cinema Reel V3.
 * Perspective 3-cover reel with masked entrance choreography, directional 3D slide
 * transitions, dual crossfading ambient colour pools, scoped keyboard/swipe controls,
 * and shared-element View Transition support into CaseStudyPage.
 */
export function ProjectsSection({
  activeIndex = 0,
  onActiveIndexChange,
  onOpenCaseStudy,
  ctaButtonRef,
}) {
  const sectionRef = useRef(null);
  const swipeRef = useRef({ active: false, startX: 0, startY: 0, didSwipe: false });
  const { reducedMotion } = useMotion();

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

  // One-time V3 entrance reveal as #projects enters the viewport.
  useGSAP(
    () => {
      const root = sectionRef.current;
      if (!root) return;

      const headingMask = root.querySelector('[data-reel-heading-line]');
      const centerFrame = root.querySelector('[data-reel-center]');
      const sideFrames = root.querySelectorAll('[data-reel-side]');
      const infoItems = root.querySelectorAll('[data-reel-info-item]');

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
            duration: 0.45,
            ease: 'power3.out',
            clearProps: 'transform',
          },
          0
        );
      }

      if (centerFrame) {
        tl.fromTo(
          centerFrame,
          { scale: 0.91, y: 20, opacity: 0 },
          {
            scale: 1,
            y: 0,
            opacity: 1,
            duration: 0.65,
            ease: 'power3.out',
            clearProps: 'transform',
          },
          0.1
        );
      }

      if (sideFrames.length) {
        tl.fromTo(
          sideFrames,
          { opacity: 0, scale: 0.76 },
          {
            opacity: 0.5,
            scale: 0.82,
            duration: 0.6,
            stagger: 0.07,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          0.18
        );
      }

      if (infoItems.length) {
        tl.fromTo(
          infoItems,
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.42,
            stagger: 0.055,
            ease: 'power3.out',
            clearProps: 'transform',
          },
          0.2
        );
      }
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  // Directional frame & copy transition on project switch (cancels stale tweens on rapid input).
  useEffect(() => {
    const root = sectionRef.current;
    if (!root || reducedMotion) return undefined;

    const centerImg = root.querySelector('[data-reel-center-img]');
    const info = root.querySelector('[data-reel-info]');
    const tweens = [];

    if (centerImg) {
      tweens.push(
        gsap.fromTo(
          centerImg,
          {
            opacity: 0.42,
            scale: 0.9,
            rotationY: slideDir >= 0 ? -24 : 24,
          },
          {
            opacity: 1,
            scale: 1,
            rotationY: 0,
            duration: 0.62,
            ease: 'power3.out',
            clearProps: 'transform',
          }
        )
      );
    }

    if (info) {
      tweens.push(
        gsap.fromTo(
          info,
          { opacity: 0.35, y: 8 },
          {
            opacity: 1,
            y: 0,
            duration: 0.38,
            ease: 'power3.out',
            clearProps: 'transform',
          }
        )
      );
    }

    return () => {
      tweens.forEach((t) => t.kill());
    };
  }, [safeIndex, slideDir, reducedMotion]);

  const selectIndex = useCallback(
    (idx, explicitDir = null) => {
      const wrapped = ((idx % total) + total) % total;
      if (wrapped === safeIndex) return;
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

  // Scoped keyboard navigation strictly inside #projects.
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
        <header className="cn-reel-header">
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

            {/* Active Centre 16:10 Screen */}
            <button
              type="button"
              data-reel-center
              onClick={handleActiveCoverClick}
              aria-label={`View case study for ${activeProject.fullTitle}`}
              className="cn-reel-slide cn-reel-center"
            >
              {renderSlideImg(activeProject, true)}
            </button>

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
              <span>View case study</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </div>

          {/* 10 Clickable Progress Marks (active stretches 18px -> 36px) */}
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
