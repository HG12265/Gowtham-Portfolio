import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, RefreshCw } from 'lucide-react';
import { gsap, useGSAP } from '../config/animation';
import { PROJECTS, resolveProjectAsset } from '../data/projects';
import { useMotion } from '../hooks/useMotion';

const SWIPE_THRESHOLD = 45;

/**
 * Phase 05.3 — Cinema Reel V2.
 * Perspective 3-slide reel (prev | active | next) with ambient per-project colour pool,
 * scoped keyboard/swipe navigation, single active index, and 10 progress marks.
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

  const total = PROJECTS.length;
  const safeIndex = ((activeIndex % total) + total) % total;
  const prevIndex = (safeIndex - 1 + total) % total;
  const nextIndex = (safeIndex + 1) % total;

  const activeProject = PROJECTS[safeIndex];
  const prevProject = PROJECTS[prevIndex];
  const nextProject = PROJECTS[nextIndex];

  // One-time subtle entrance reveal on section scroll.
  useGSAP(
    () => {
      const root = sectionRef.current;
      if (!root) return;
      const items = root.querySelectorAll('[data-reel-reveal]');
      if (reducedMotion) {
        gsap.set(items, { opacity: 1, y: 0, clearProps: 'transform' });
        return;
      }
      gsap.fromTo(
        items,
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.52,
          stagger: 0.06,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: root,
            start: 'top 86%',
            once: true,
          },
        }
      );
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  // Subtle atomic copy update transition.
  useEffect(() => {
    const root = sectionRef.current;
    if (!root || reducedMotion) return undefined;
    const info = root.querySelector('[data-reel-info]');
    if (!info) return undefined;
    const tween = gsap.fromTo(
      info,
      { opacity: 0.4, y: 8 },
      { opacity: 1, y: 0, duration: 0.3, ease: 'power3.out', clearProps: 'transform' }
    );
    return () => tween.kill();
  }, [safeIndex, reducedMotion]);

  const selectIndex = useCallback(
    (idx) => {
      const wrapped = ((idx % total) + total) % total;
      onActiveIndexChange?.(wrapped);
    },
    [onActiveIndexChange, total]
  );

  const goPrev = useCallback(() => selectIndex(safeIndex - 1), [selectIndex, safeIndex]);
  const goNext = useCallback(() => selectIndex(safeIndex + 1), [selectIndex, safeIndex]);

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
        src={src}
        alt={isActive ? `${project.fullTitle} — ${project.captions[0]}` : ''}
        width={1600}
        height={1000}
        loading={isActive && safeIndex === 0 ? 'eager' : 'lazy'}
        decoding="async"
        onError={() => setFailedCovers((prev) => ({ ...prev, [key]: true }))}
        className="cn-reel-img"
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
      style={{ '--reel-accent': activeProject.accentPool }}
    >
      {/* Soft radial pool of active project colour fading to jet black */}
      <div className="cn-reel-pool" aria-hidden="true" />

      <div className="cn-reel-inner">
        {/* Compact Heading */}
        <header data-reel-reveal className="cn-reel-header">
          <h2 id="projects-heading" className="cn-reel-heading">
            Selected work<span className="text-[var(--color-cherry-red)]">.</span>
          </h2>
        </header>

        {/* Perspective 3-Cover Cinema Stage */}
        <div
          data-reel-reveal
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
              onClick={goPrev}
              aria-label={`Select previous project: ${prevProject.title}`}
              className="cn-reel-slide cn-reel-side cn-reel-prev"
            >
              {renderSlideImg(prevProject, false)}
            </button>

            {/* Active Centre 16:10 Screen */}
            <button
              type="button"
              onClick={handleActiveCoverClick}
              aria-label={`View case study for ${activeProject.fullTitle}`}
              className="cn-reel-slide cn-reel-center"
            >
              {renderSlideImg(activeProject, true)}
            </button>

            {/* Next Receding Cover */}
            <button
              type="button"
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
          <p className="cn-reel-meta">
            <span className="cn-reel-index">
              {activeProject.index} / {String(total).padStart(2, '0')}
            </span>
            <span aria-hidden="true">·</span>
            <span>{activeProject.category}</span>
            <span aria-hidden="true">·</span>
            <span>{activeProject.role}</span>
          </p>

          <h3 className="cn-reel-title">{activeProject.title}</h3>
          <p className="cn-reel-summary">{activeProject.summary}</p>

          <div className="cn-reel-cta-row">
            <button
              ref={ctaButtonRef}
              type="button"
              onClick={(event) => onOpenCaseStudy?.(activeProject, event.currentTarget)}
              className="cn-reel-cta"
            >
              <span>View case study</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* 10 Short Clickable Progress Marks */}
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
