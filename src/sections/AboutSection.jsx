import { useRef } from 'react';
import {
  ABOUT_HIGHLIGHTS,
  ABOUT_IDENTITY_DETAILS,
  PORTFOLIO_DATA,
} from '../data/portfolioData';
import { useAboutAnimation } from '../hooks/useAboutAnimation';
import { useMotion } from '../hooks/useMotion';
import { MonoLabel } from '../components/common';
import { Container } from '../components/layout';
import {
  AboutNarrative,
  IdentityGrid,
  PersonalWordmark,
  PortraitFrame,
  ProfessionalHighlights,
  SocialLinks,
} from '../components/about';

/**
 * Phase 03 — Cinematic About Me Section.
 * Asymmetric editorial composition combining Gowtham's verified portrait,
 * four-paragraph biography, identity details, resume-derived highlights,
 * decorative wordmark, and verified social links.
 */
export function AboutSection() {
  const aboutRef = useRef(null);
  const { reducedMotion } = useMotion();

  useAboutAnimation({ aboutRef, reducedMotion });

  const { profile, about, socialLinks } = PORTFOLIO_DATA;

  return (
    <section
      id="about"
      ref={aboutRef}
      aria-labelledby="about-heading"
      className="cn-about-section relative z-10 border-t border-[var(--color-hairline)] bg-[var(--color-secondary-bg)] py-20 sm:py-28 lg:py-32"
    >
      <Container>
        {/* Top Architectural Hairline */}
        <div
          data-about-line
          aria-hidden="true"
          className="mb-10 h-px w-full bg-gradient-to-r from-[var(--color-cherry-red)] via-[var(--color-muted-border)] to-transparent"
        />

        {/* Chapter Header */}
        <header className="mb-12 sm:mb-16">
          <div
            data-about-eyebrow
            className="mb-3.5 flex flex-wrap items-center gap-3"
          >
            <MonoLabel tone="accent" className="font-medium">
              {about.sectionIndex}
            </MonoLabel>
            <span
              className="h-px w-8 bg-[var(--color-muted-border)]"
              aria-hidden="true"
            />
            <MonoLabel tone="muted">{PORTFOLIO_DATA.brand.identityLabel}</MonoLabel>
          </div>

          <h2
            id="about-heading"
            className="cn-about-heading-mask font-[var(--font-display)] text-[length:var(--text-h1)] leading-[1.02] font-bold tracking-[var(--tracking-display)] text-[var(--color-primary-text)]"
          >
            <span data-about-heading-line className="cn-about-heading-line">
              {about.heading}
            </span>
          </h2>
        </header>

        {/* Asymmetric Editorial Grid: Portrait Left, Narrative Right */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-14 xl:gap-16">
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <PortraitFrame
              src={profile.portrait?.src}
              alt={profile.portrait?.alt}
              width={profile.portrait?.width}
              height={profile.portrait?.height}
              caption={profile.portrait?.caption}
            />

            <PersonalWordmark
              primary={about.wordmark.primary}
              caption={about.wordmark.caption}
              className="mt-7 hidden lg:inline-flex"
            />
          </div>

          <div className="lg:col-span-7">
            <AboutNarrative
              introHeading={about.introHeading}
              title={about.title}
              tagline={about.tagline}
              paragraphs={about.paragraphs}
              interests={about.interests}
            />

            <IdentityGrid items={ABOUT_IDENTITY_DETAILS} />

            <ProfessionalHighlights items={ABOUT_HIGHLIGHTS} />

            <div className="mt-9 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <SocialLinks links={socialLinks} />
            </div>

            <PersonalWordmark
              primary={about.wordmark.primary}
              caption={about.wordmark.caption}
              className="mt-8 lg:hidden"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
