import { Suspense, lazy, useCallback, useState } from 'react';
import { CinematicPreloader } from './components/animations';
import { AmbientBackdrop, Navbar } from './components/layout';
import { useMotion } from './hooks/useMotion';
import { AboutSection } from './sections/AboutSection';
import { HeroSection } from './sections/HeroSection';
import { SkillsSection } from './sections/SkillsSection';
import { shouldPlayIntro } from './utils/motion';

const LazyDesignSystemPreview = lazy(() =>
  import('./sections/DesignSystemPreview').then((module) => ({
    default: module.DesignSystemPreview,
  }))
);

function isDesignSystemDevPreview() {
  if (!import.meta.env.DEV || typeof window === 'undefined') {
    return false;
  }
  const params = new URLSearchParams(window.location.search);
  return params.get('preview') === 'design-system';
}

export function App() {
  const { reducedMotion } = useMotion();
  const [introComplete, setIntroComplete] = useState(
    () => !shouldPlayIntro(reducedMotion)
  );

  const handleIntroComplete = useCallback(() => {
    setIntroComplete(true);
  }, []);

  if (isDesignSystemDevPreview()) {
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
