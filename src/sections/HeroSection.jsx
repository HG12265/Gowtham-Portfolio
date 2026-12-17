import { Suspense, lazy, useCallback, useRef, useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useHeroAnimation } from '../hooks/useHeroAnimation';
import { useInViewport } from '../hooks/useInViewport';
import { useMotion } from '../hooks/useMotion';
import { usePageVisibility } from '../hooks/usePageVisibility';
import { usePointerPosition } from '../hooks/usePointerPosition';
import { BodyText, MonoLabel } from '../components/common';
import {
  KineticText,
  MagneticButton,
  ScrollIndicator,
} from '../components/animations';
import { Container } from '../components/layout';
import { SceneBoundary, SceneFallback } from '../components/three';

const LazyHeroScene = lazy(() => import('../components/three/HeroScene'));

/**
 * Phase 02 Cinematic Hero Section.
 * Asymmetrical editorial composition pairing dominant kinetic typography
 * with a lazy-loaded interactive Three.js Crimson Noir sculpture.
 */
export function HeroSection({ introComplete = true }) {
  const heroRef = useRef(null);
  const scrollProgressRef = useRef(0);

  const { reducedMotion, scrollTo } = useMotion();
  const { pointerRef } = usePointerPosition();
  const inView = useInViewport(heroRef);
  const isPageVisible = usePageVisibility();
  const [contextLost, setContextLost] = useState(false);

  useHeroAnimation({
    heroRef,
    scrollProgressRef,
    introComplete,
    reducedMotion,
  });

  const handleContextLost = useCallback(() => {
    setContextLost(true);
  }, []);

  const handleExploreClick = () => {
    scrollTo(PORTFOLIO_DATA.hero.ctaTarget, { offset: -20 });
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      aria-labelledby="hero-heading"
      className="cn-hero-viewport relative flex items-center overflow-x-clip"
    >
      <Container className="relative z-10 w-full py-6 md:py-10">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-4">
          {/* Left Editorial Typography Column */}
          <div
            data-hero-content
            className="relative z-20 flex flex-col items-start md:col-span-7 lg:col-span-7"
          >
            {/* Section Index & Hairline */}
            <div
              data-hero-eyebrow
              className="mb-5 flex flex-wrap items-center gap-3 sm:mb-7"
            >
              <MonoLabel tone="accent" className="font-medium">
                {PORTFOLIO_DATA.hero.sectionIndex}
              </MonoLabel>
              <span
                className="h-px w-10 bg-[var(--color-cherry-red)]/70"
                aria-hidden="true"
              />
              <MonoLabel tone="muted">
                {PORTFOLIO_DATA.brand.identityLabel}
              </MonoLabel>
            </div>

            {/* Eyebrow */}
            <MonoLabel
              data-hero-eyebrow
              tone="muted"
              className="mb-2.5 block tracking-[0.14em]"
            >
              {PORTFOLIO_DATA.hero.eyebrow}
            </MonoLabel>

            {/* Dominant Kinetic Display Heading */}
            <div data-hero-title-wrap className="w-full">
              <KineticText
                id="hero-heading"
                text={PORTFOLIO_DATA.hero.heading}
                accentLastChar
              />
            </div>

            {/* Verified Professional Identity Label */}
            <div
              data-hero-supporting
              className="mt-4 inline-flex items-center gap-2.5 rounded-[var(--radius-sm)] border border-[var(--color-muted-border)] bg-[var(--color-elevated-surface)]/80 px-3 py-1.5"
            >
              <span
                className="h-1.5 w-1.5 rounded-full bg-[var(--color-cherry-red)]"
                aria-hidden="true"
              />
              <MonoLabel tone="primary" className="text-[11px] tracking-[0.12em]">
                {PORTFOLIO_DATA.hero.roleLabel}
              </MonoLabel>
            </div>

            {/* Creative Tagline & Supporting Copy */}
            <div className="mt-4 max-w-xl sm:mt-5">
              <p
                data-hero-supporting
                className="font-[var(--font-display)] text-xl font-medium tracking-[-0.015em] text-[var(--color-primary-text)] sm:text-2xl md:text-[1.65rem]"
              >
                {PORTFOLIO_DATA.hero.tagline}
              </p>
              <BodyText
                data-hero-supporting
                size="lead"
                className="mt-2.5 max-w-md"
              >
                {PORTFOLIO_DATA.hero.description}
              </BodyText>
            </div>

            {/* Primary Magnetic CTA + Scroll Indicator */}
            <div
              data-hero-actions
              className="mt-8 flex flex-wrap items-center gap-5 sm:mt-10 sm:gap-7"
            >
              <MagneticButton onClick={handleExploreClick}>
                {PORTFOLIO_DATA.hero.ctaLabel}
              </MagneticButton>

              <ScrollIndicator
                label={PORTFOLIO_DATA.hero.scrollLabel}
                onClick={handleExploreClick}
              />
            </div>
          </div>

          {/* Right / Mobile-Framed 3D Sculpture Stage */}
          <div
            data-hero-sculpture
            className="relative z-10 flex flex-col items-center justify-center md:col-span-5 lg:col-span-5"
          >
            {/* Controlled studio halo behind sculpture */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 m-auto h-[72%] w-[72%] rounded-full opacity-55"
              style={{
                background:
                  'radial-gradient(circle at center, rgba(210, 4, 45, 0.24) 0%, rgba(144, 0, 31, 0.08) 46%, transparent 72%)',
              }}
            />

            <div
              aria-hidden="true"
              className="relative h-[270px] w-full max-w-[340px] sm:h-[330px] sm:max-w-[400px] md:h-[400px] md:max-w-none lg:h-[490px] lg:w-[112%] lg:-ml-8 xl:h-[540px] xl:w-[116%] xl:-ml-12"
            >
              <SceneBoundary
                forceFallback={contextLost}
                fallback={<SceneFallback />}
              >
                <Suspense fallback={<SceneFallback />}>
                  <LazyHeroScene
                    pointerRef={pointerRef}
                    scrollProgressRef={scrollProgressRef}
                    inView={inView}
                    isPageVisible={isPageVisible}
                    introComplete={introComplete}
                    onContextLost={handleContextLost}
                  />
                </Suspense>
              </SceneBoundary>
            </div>

            <MonoLabel
              tone="muted"
              className="mt-1 text-center text-[10px] tracking-[0.14em] opacity-70"
            >
              {PORTFOLIO_DATA.hero.sculptureCaption}
            </MonoLabel>
          </div>
        </div>
      </Container>
    </section>
  );
}
