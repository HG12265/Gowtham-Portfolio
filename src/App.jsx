import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { CinematicPreloader } from './components/animations';
import { AmbientBackdrop, Navbar } from './components/layout';
import { PROJECTS, findProjectById } from './data/projects';
import { useMotion } from './hooks/useMotion';
import { AboutSection } from './sections/AboutSection';
import { CaseStudyPage } from './sections/CaseStudyPage';
import { HeroSection } from './sections/HeroSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { SkillsSection } from './sections/SkillsSection';
import { shouldPlayIntro } from './utils/motion';

const LazyDesignSystemPreview = import.meta.env.DEV
  ? lazy(() =>
      import('./sections/DesignSystemPreview').then((module) => ({
        default: module.DesignSystemPreview,
      }))
    )
  : null;

const LazySculpturePreview = import.meta.env.DEV
  ? lazy(() => import('./components/three/HeroScene'))
  : null;

function getDevPreviewMode() {
  if (!import.meta.env.DEV || typeof window === 'undefined') {
    return null;
  }
  const params = new URLSearchParams(window.location.search);
  return params.get('preview');
}

function getCaseStudyIdFromHash() {
  if (typeof window === 'undefined') return null;
  const match = window.location.hash.match(/^#\/case-study\/([^/?#]+)/);
  return match ? decodeURIComponent(match[1]) : null;
}

export function App() {
  const { reducedMotion } = useMotion();
  const [introComplete, setIntroComplete] = useState(
    () => !shouldPlayIntro(reducedMotion)
  );
  const [reelIndex, setReelIndex] = useState(0);
  const [caseStudyId, setCaseStudyId] = useState(() => getCaseStudyIdFromHash());

  const savedScrollYRef = useRef(0);
  const reelCtaRef = useRef(null);
  const lastOpenerRef = useRef(null);
  const returningFromCaseStudyRef = useRef(false);

  const handleIntroComplete = useCallback(() => {
    setIntroComplete(true);
  }, []);

  // Sync browser Back/Forward and direct shareable URLs.
  useEffect(() => {
    const handleHashChange = () => {
      const nextId = getCaseStudyIdFromHash();
      setCaseStudyId((prevId) => {
        if (prevId && !nextId) {
          returningFromCaseStudyRef.current = true;
        }
        return nextId;
      });
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Restore reel scroll position and focus when returning from a case study.
  useEffect(() => {
    if (!caseStudyId && returningFromCaseStudyRef.current) {
      returningFromCaseStudyRef.current = false;
      const targetY = savedScrollYRef.current;
      const restoreTimer = window.setTimeout(() => {
        if (targetY > 0) {
          window.scrollTo({ top: targetY, behavior: 'auto' });
        } else {
          document.getElementById('projects')?.scrollIntoView({ behavior: 'auto' });
        }
        (lastOpenerRef.current || reelCtaRef.current)?.focus?.({ preventScroll: true });
      }, 30);
      return () => window.clearTimeout(restoreTimer);
    }
    return undefined;
  }, [caseStudyId]);

  const handleOpenCaseStudy = useCallback(
    (project, openerEl) => {
      if (!project) return;
      if (!getCaseStudyIdFromHash()) {
        savedScrollYRef.current = window.scrollY;
        lastOpenerRef.current = openerEl || null;
      }
      const idx = PROJECTS.findIndex((p) => p.id === project.id);
      if (idx !== -1) setReelIndex(idx);

      const updateRoute = () => {
        window.location.hash = `#/case-study/${project.id}`;
        setCaseStudyId(project.id);
      };

      if (
        !reducedMotion &&
        typeof document !== 'undefined' &&
        typeof document.startViewTransition === 'function'
      ) {
        try {
          document.startViewTransition(() => {
            flushSync(updateRoute);
          });
          return;
        } catch {
          // Fall through to standard update if View Transition fails.
        }
      }

      updateRoute();
    },
    [reducedMotion]
  );

  const handleBackToReel = useCallback(() => {
    returningFromCaseStudyRef.current = true;
    const updateRoute = () => {
      window.history.replaceState(null, '', '#projects');
      setCaseStudyId(null);
    };

    if (
      !reducedMotion &&
      typeof document !== 'undefined' &&
      typeof document.startViewTransition === 'function'
    ) {
      try {
        document.startViewTransition(() => {
          flushSync(updateRoute);
        });
        return;
      } catch {
        // Fall through cleanly.
      }
    }

    updateRoute();
  }, [reducedMotion]);

  const devPreview = getDevPreviewMode();

  if (devPreview === 'design-system' && LazyDesignSystemPreview) {
    return (
      <div className="relative min-h-dvh bg-[var(--color-jet-black)] text-[var(--color-primary-text)]">
        <a href="#main-content" className="cn-skip-link">
          Skip to content
        </a>
        <AmbientBackdrop />
        <main id="main-content" tabIndex={-1} className="outline-none">
          <Suspense fallback={null}>
            <LazyDesignSystemPreview />
          </Suspense>
        </main>
      </div>
    );
  }

  if (devPreview === 'sculpture' && LazySculpturePreview) {
    return (
      <div className="relative flex min-h-dvh items-center justify-center bg-[var(--color-jet-black)] text-[var(--color-primary-text)]">
        <div className="h-[520px] w-full max-w-[600px]">
          <Suspense fallback={null}>
            <LazySculpturePreview introComplete />
          </Suspense>
        </div>
      </div>
    );
  }

  const activeCaseStudy = caseStudyId ? findProjectById(caseStudyId) : null;

  if (activeCaseStudy) {
    return (
      <CaseStudyPage
        key={activeCaseStudy.id}
        project={activeCaseStudy}
        onBackToReel={handleBackToReel}
        onOpenProject={(nextProject) => handleOpenCaseStudy(nextProject)}
      />
    );
  }

  return (
    <div className="relative min-h-dvh bg-[var(--color-jet-black)] text-[var(--color-primary-text)]">
      <a href="#main-content" className="cn-skip-link">
        Skip to content
      </a>

      <CinematicPreloader onComplete={handleIntroComplete} />

      <AmbientBackdrop />

      <Navbar />

      <main id="main-content" tabIndex={-1} className="outline-none">
        <HeroSection introComplete={introComplete} />
        <AboutSection />
        <ProjectsSection
          activeIndex={reelIndex}
          onActiveIndexChange={setReelIndex}
          onOpenCaseStudy={handleOpenCaseStudy}
          ctaButtonRef={reelCtaRef}
        />
        <SkillsSection />
      </main>
    </div>
  );
}

export default App;
