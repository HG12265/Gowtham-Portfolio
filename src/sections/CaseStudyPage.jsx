import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  GitBranch,
  Maximize2,
} from 'lucide-react';
import {
  PROJECTS,
  getNextProject,
  resolveProjectAsset,
} from '../data/projects';
import { FullscreenLightbox } from '../components/projects';

const SWIPE_THRESHOLD = 45;

/**
 * Full Case Study Page (Phase 05.3).
 * Navigable via #/case-study/<project-id>, supports refresh/back/deep links,
 * sticky jump bar, warm smoke-white workflow band, and fullscreen zoom dialog.
 */
export function CaseStudyPage({ project, onBackToReel, onOpenProject }) {
  const headingRef = useRef(null);
  const zoomOpenerRef = useRef(null);
  const swipeRef = useRef({ active: false, startX: 0, startY: 0 });

  const [heroSlide, setHeroSlide] = useState(project.lead ?? 0);
  const [workflowStep, setWorkflowStep] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeChapter, setActiveChapter] = useState('cs-overview');

  const nextProject = getNextProject(project.id);
  const total = PROJECTS.length;

  // Update document title and move keyboard focus to the new h1 on mount/project switch.
  useEffect(() => {
    const prevTitle = document.title;
    document.title = `${project.title} — Gowtham`;
    window.scrollTo({ top: 0, behavior: 'auto' });

    const focusTimer = window.setTimeout(() => {
      headingRef.current?.focus({ preventScroll: true });
    }, 30);

    return () => {
      window.clearTimeout(focusTimer);
      document.title = prevTitle;
    };
  }, [project.id, project.title]);

  // Lightweight reading progress bar via passive scroll listener.
  useEffect(() => {
    const updateProgress = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      setScrollProgress(ratio);
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, [project.id]);

  // Highlight active chapter in the sticky reading bar as the user scrolls.
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;
    const ids = ['cs-overview', 'cs-challenge', 'cs-workflow', 'cs-engineering'];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!els.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveChapter(entry.target.id);
          }
        });
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: 0.05 }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [project.id]);

  const scrollToBand = useCallback((id) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleHeroPointerDown = (event) => {
    if (event.pointerType === 'mouse') return;
    swipeRef.current = { active: true, startX: event.clientX, startY: event.clientY };
  };

  const handleHeroPointerUp = (event) => {
    if (!swipeRef.current.active) return;
    const dx = event.clientX - swipeRef.current.startX;
    const dy = event.clientY - swipeRef.current.startY;
    swipeRef.current.active = false;
    if (Math.abs(dx) >= SWIPE_THRESHOLD && Math.abs(dx) > Math.abs(dy) * 1.25) {
      const len = project.images.length;
      if (dx < 0) setHeroSlide((prev) => (prev + 1) % len);
      else setHeroSlide((prev) => (prev - 1 + len) % len);
    }
  };

  const heroSrc = resolveProjectAsset(project.images[heroSlide]);
  const heroCaption = project.captions[heroSlide] || `Screenshot ${heroSlide + 1}`;
  const isHeroPortrait = heroSlide === 1;

  const wfImageIndex = project.workflow.images[workflowStep] ?? 0;
  const wfSrc = resolveProjectAsset(project.images[wfImageIndex]);
  const wfCaption = project.captions[wfImageIndex] || `Screenshot ${wfImageIndex + 1}`;

  return (
    <article
      className="cn-cs-page"
      style={{ '--cs-accent': project.accentPool }}
    >
      {/* Compact Sticky Top Bar */}
      <header className="cn-cs-topbar">
        <div className="cn-cs-topbar-inner">
          <button
            type="button"
            onClick={onBackToReel}
            className="cn-cs-back-btn"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to reel</span>
          </button>

          <nav aria-label="Case study sections" className="cn-cs-jumps">
            {[
              { id: 'cs-overview', label: 'Overview' },
              { id: 'cs-challenge', label: 'Challenge' },
              { id: 'cs-workflow', label: 'Workflow' },
              { id: 'cs-engineering', label: 'Engineering' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                aria-current={activeChapter === item.id ? 'true' : undefined}
                onClick={() => scrollToBand(item.id)}
                className={`cn-cs-jump-btn${activeChapter === item.id ? ' is-active' : ''}`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <span className="cn-cs-topbar-index">
            {project.index} / {String(total).padStart(2, '0')}
          </span>
        </div>

        {/* Thin red reading progress line */}
        <div className="cn-cs-progress-track" aria-hidden="true">
          <div
            className="cn-cs-progress-fill"
            style={{ transform: `scaleX(${scrollProgress})` }}
          />
        </div>
      </header>

      {/* Band 1 — Dark Cinematic Opening */}
      <section id="cs-overview" className="cn-cs-hero">
        <div className="cn-cs-container">
          <div className="cn-cs-hero-grid">
            {/* Left 42% */}
            <div className="cn-cs-hero-left">
              <p className="cn-cs-eyebrow">{project.category}</p>

              <h1
                ref={headingRef}
                tabIndex={-1}
                aria-label={project.fullTitle}
                className="cn-cs-title"
              >
                {project.lines?.length ? (
                  project.lines.map((line, i) => (
                    <span key={line} className="block">
                      {line}
                      {i === project.lines.length - 1 && (
                        <span className="text-[var(--color-cherry-red)]">.</span>
                      )}
                    </span>
                  ))
                ) : (
                  <>
                    {project.title}
                    <span className="text-[var(--color-cherry-red)]">.</span>
                  </>
                )}
              </h1>

              <p className="cn-cs-summary">{project.summary}</p>

              <div className="cn-cs-hero-actions">
                {project.live ? (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit website for ${project.fullTitle} (opens in a new tab)`}
                    className="cn-cs-btn cn-cs-btn-primary"
                  >
                    <span>Visit website</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="cn-cs-campus-only">Campus network only</span>
                )}

                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View GitHub repository for ${project.fullTitle} (opens in a new tab)`}
                    className="cn-cs-btn cn-cs-btn-secondary"
                  >
                    <GitBranch className="h-4 w-4" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                )}
              </div>
            </div>

            {/* Right 53% */}
            <div className="cn-cs-hero-right">
              <div
                className={`cn-cs-media-frame${isHeroPortrait ? ' is-portrait' : ''}`}
                onPointerDown={handleHeroPointerDown}
                onPointerUp={handleHeroPointerUp}
                onPointerCancel={() => {
                  swipeRef.current.active = false;
                }}
              >
                <img
                  key={`${project.id}-hero-${heroSlide}`}
                  src={heroSrc}
                  alt={`${project.fullTitle} — ${heroCaption}`}
                  decoding="async"
                  className={`cn-cs-hero-img${isHeroPortrait ? ' is-portrait' : ''}${heroSlide === (project.lead ?? 0) ? ' cn-vt-hero' : ''}`}
                />

                <button
                  ref={zoomOpenerRef}
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  aria-label={`Zoom screenshot: ${heroCaption}`}
                  className="cn-cs-zoom-btn"
                >
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="cn-cs-media-bar">
                <p className="cn-cs-caption">{heroCaption}</p>
                <div
                  role="group"
                  aria-label="Choose hero screenshot"
                  className="cn-cs-selectors"
                >
                  {project.images.map((_, idx) => (
                    <button
                      key={`sel-${idx}`}
                      type="button"
                      aria-current={idx === heroSlide ? 'true' : undefined}
                      aria-label={`View screenshot ${idx + 1}: ${project.captions[idx]}`}
                      onClick={() => setHeroSlide(idx)}
                      className={`cn-cs-selector${idx === heroSlide ? ' is-active' : ''}`}
                    >
                      0{idx + 1}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Restrained Single-Line Facts Strip */}
          <dl className="cn-cs-facts">
            <div className="cn-cs-fact">
              <dt>{project.institution ? 'Institution' : 'Project'}</dt>
              <dd>{project.institution || project.title}</dd>
            </div>
            <div className="cn-cs-fact">
              <dt>Role</dt>
              <dd>{project.role}</dd>
            </div>
            <div className="cn-cs-fact">
              <dt>Stack</dt>
              <dd>{project.stack.join(' · ')}</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Band 2 — The Challenge (borderless + 3 project-specific capabilities) */}
      <section id="cs-challenge" className="cn-cs-challenge">
        <div className="cn-cs-container">
          <p className="cn-cs-section-label">The challenge</p>
          <div className="cn-cs-challenge-grid">
            <h2 className="cn-cs-question">{project.question}</h2>
            <p className="cn-cs-problem">{project.problem}</p>
          </div>

          {project.highlights?.length > 0 && (
            <ol className="cn-cs-highlights">
              {project.highlights.map((item, idx) => (
                <li key={item} className="cn-cs-highlight-item">
                  <span className="cn-cs-highlight-num">0{idx + 1}</span>
                  <span className="cn-cs-highlight-text">{item}</span>
                </li>
              ))}
            </ol>
          )}
        </div>
      </section>

      {/* Band 3 — How It Works (Warm Smoke-White Contrast Band) */}
      <section id="cs-workflow" className="cn-cs-workflow">
        <div className="cn-cs-container">
          <p className="cn-cs-workflow-label">How it works</p>
          <div className="cn-cs-workflow-grid">
            {/* Reference Screenshot */}
            <div className="cn-cs-workflow-media">
              <div className="cn-cs-workflow-frame">
                <img
                  key={`${project.id}-wf-${wfImageIndex}`}
                  src={wfSrc}
                  alt={`${project.fullTitle} — ${wfCaption}`}
                  loading="lazy"
                  decoding="async"
                  className="cn-cs-workflow-img"
                />
              </div>
              <p className="cn-cs-workflow-caption">
                Reference screen: {wfCaption}
              </p>
            </div>

            {/* Three Interactive Steps (all explanations remain visible) */}
            <ol className="cn-cs-steps">
              {project.workflow.titles.map((stepTitle, idx) => {
                const isActive = idx === workflowStep;
                return (
                  <li key={stepTitle}>
                    <button
                      type="button"
                      aria-current={isActive ? 'step' : undefined}
                      onClick={() => setWorkflowStep(idx)}
                      className={`cn-cs-step${isActive ? ' is-active' : ''}`}
                    >
                      <span className="cn-cs-step-num">0{idx + 1}</span>
                      <span className="cn-cs-step-body">
                        <span className="cn-cs-step-title">{stepTitle}</span>
                        <span className="cn-cs-step-desc">
                          {project.steps[idx]}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      {/* Band 4 — Engineering & Next Project */}
      <section id="cs-engineering" className="cn-cs-engineering">
        <div className="cn-cs-eng-glow" aria-hidden="true" />
        <div className="cn-cs-container relative z-10">
          <p className="cn-cs-section-label">Engineering</p>
          <div className="cn-cs-eng-grid">
            <h2 className="cn-cs-decision">{project.decision}</h2>
            <p className="cn-cs-eng-copy">{project.engineering}</p>
          </div>

          <p className="cn-cs-outcome">{project.outcome}</p>

          {/* Next Project Link */}
          <div className="cn-cs-next-wrap">
            <p className="cn-cs-next-eyebrow">Next project</p>
            <button
              type="button"
              onClick={() => onOpenProject(nextProject)}
              className="cn-cs-next-link"
            >
              <span className="cn-cs-next-thumb">
                <img
                  src={resolveProjectAsset(nextProject.images[0])}
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
              </span>
              <span className="cn-cs-next-text">
                <span className="cn-cs-next-index">{nextProject.index} / {String(total).padStart(2, '0')}</span>
                <span className="cn-cs-next-title">{nextProject.title}</span>
              </span>
              <span className="cn-cs-next-arrow" aria-hidden="true">
                <ArrowRight className="h-5 w-5" />
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Fullscreen Zoom Dialog */}
      {lightboxOpen && (
        <FullscreenLightbox
          project={project}
          initialSlide={heroSlide}
          onClose={() => setLightboxOpen(false)}
          returnFocusRef={zoomOpenerRef}
        />
      )}
    </article>
  );
}
