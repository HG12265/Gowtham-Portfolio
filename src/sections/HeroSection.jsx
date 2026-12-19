import { useRef } from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useHeroAnimation } from '../hooks/useHeroAnimation';
import { useInViewport } from '../hooks/useInViewport';
import { useMotion } from '../hooks/useMotion';
import { usePageVisibility } from '../hooks/usePageVisibility';
import { BodyText, Button, MonoLabel } from '../components/common';
import {
  KineticText,
  MagneticButton,
  ScrollIndicator,
} from '../components/animations';
import { SocialLinks } from '../components/about';
import { DeveloperWorkspace, HeroBackground } from '../components/hero';
import { Container } from '../components/layout';

/**
 * Refined Phase 04.2 Hero Section.
 * Preserves the approved left-side developer portfolio layout while replacing
 * the right-side 3D canvas with the lightweight Cinematic Developer Workspace.
 */
export function HeroSection({ introComplete = true }) {
  const heroRef = useRef(null);

  const { reducedMotion, scrollTo } = useMotion();
  const inView = useInViewport(heroRef);
  const isPageVisible = usePageVisibility();

  useHeroAnimation({
    heroRef,
    introComplete,
    reducedMotion,
  });

  const handleNavigate = (target) => {
    const header = document.querySelector('[data-navbar]');
    const offset = header ? -Math.ceil(header.getBoundingClientRect().height) : -72;
    scrollTo(target, { offset: target === '#hero' ? 0 : offset });
  };

  const { hero, socialLinks } = PORTFOLIO_DATA;

  return (
    <section
      id="hero"
      ref={heroRef}
      aria-labelledby="hero-heading"
      className="cn-hero-viewport relative flex flex-col justify-center overflow-x-clip bg-[#08080A]"
    >
      <HeroBackground
        inView={inView}
        isPageVisible={isPageVisible}
        reducedMotion={reducedMotion}
      />

      <Container className="relative z-10 w-full py-5 md:py-8">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-8 lg:gap-10">
          {/* Preserved Left Content Area (~58%) */}
          <div
            data-hero-content
            className="relative z-20 flex flex-col items-start md:col-span-7"
          >
            {/* Minimal Introductory Label */}
            <div data-hero-eyebrow className="mb-3 flex items-center gap-3">
              <span
                className="h-px w-8 bg-[var(--color-cherry-red)]"
                aria-hidden="true"
              />
              <MonoLabel tone="accent" className="font-medium tracking-[0.16em]">
                {hero.greeting}
              </MonoLabel>
            </div>

            {/* Refined Title-Case Display Name */}
            <div data-hero-title-wrap className="w-full">
              <KineticText
                id="hero-heading"
                text={hero.heading}
                accentLastChar
              />
            </div>

            {/* Prominent Professional Designation */}
            <p
              data-hero-designation
              className="cn-hero-designation mt-2.5 font-[var(--font-display)] font-semibold text-[var(--color-primary-text)] sm:mt-3"
            >
              {hero.designation}
            </p>

            {/* Supporting Academic Identity & Location */}
            <div
              data-hero-supporting
              className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-[var(--color-secondary-text)] sm:text-[15px]"
            >
              <span className="font-[var(--font-sans)] font-medium text-[var(--color-primary-text)]/85">
                {hero.academicIdentity}
              </span>
              <span
                className="hidden h-1 w-1 rounded-full bg-[var(--color-cherry-red)] sm:inline-block"
                aria-hidden="true"
              />
              <span className="inline-flex items-center gap-1.5">
                <MapPin
                  className="h-3.5 w-3.5 text-[var(--color-cherry-red)]"
                  aria-hidden="true"
                />
                <span>{hero.location}</span>
              </span>
            </div>

            {/* Concise Professional Introduction */}
            <BodyText
              data-hero-supporting
              size="lead"
              className="mt-4 max-w-xl text-[16.5px] leading-relaxed sm:mt-5 sm:text-[18.5px]"
            >
              {hero.description}
            </BodyText>

            {/* Primary & Secondary CTA Buttons */}
            <div
              data-hero-actions
              className="mt-7 flex flex-wrap items-center gap-3.5 sm:mt-8"
            >
              <MagneticButton
                strength={0.12}
                onClick={() => handleNavigate(hero.primaryCta.target)}
              >
                {hero.primaryCta.label}
              </MagneticButton>

              <Button
                as="a"
                href={hero.secondaryCta.target}
                variant="secondary"
                size="lg"
                onClick={(event) => {
                  event.preventDefault();
                  handleNavigate(hero.secondaryCta.target);
                }}
                rightIcon={
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                }
                className="group"
              >
                {hero.secondaryCta.label}
              </Button>
            </div>

            {/* Minimal Social Profile Links */}
            <div
              data-hero-socials
              className="mt-6 border-t border-[var(--color-hairline)] pt-5 sm:mt-7"
            >
              <SocialLinks links={socialLinks} variant="minimal" />
            </div>
          </div>

          {/* Right Area: Lightweight Cinematic Developer Workspace (~42%) */}
          <div
            data-hero-workspace
            className="relative z-10 flex items-center justify-center md:col-span-5"
          >
            <DeveloperWorkspace
              introComplete={introComplete}
              reducedMotion={reducedMotion}
              inView={inView}
              isPageVisible={isPageVisible}
            />
          </div>
        </div>

        {/* Minimal Scroll Indicator */}
        <div data-hero-scroll className="mt-4 flex justify-start md:mt-6">
          <ScrollIndicator
            label={hero.scrollLabel}
            onClick={() => handleNavigate(hero.primaryCta.target)}
          />
        </div>
      </Container>
    </section>
  );
}
