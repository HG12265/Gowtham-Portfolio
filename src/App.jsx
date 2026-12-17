import { Suspense, lazy, useCallback, useState } from 'react';
import { CinematicPreloader } from './components/animations';
import { AmbientBackdrop, Navbar } from './components/layout';
import { useMotion } from './hooks/useMotion';
import { AboutSection } from './sections/AboutSection';
import { HeroSection } from './sections/HeroSection';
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

export function App() {
  const { reducedMotion } = useMotion();
  const [introComplete, setIntroComplete] = useState(
    () => !shouldPlayIntro(reducedMotion)
  );

  const handleIntroComplete = useCallback(() => {
    setIntroComplete(true);
  }, []);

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
        <SkillsSection />
      </main>
    </div>
  );
}

export default App;
