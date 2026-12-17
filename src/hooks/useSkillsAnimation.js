import { ANIMATION_TOKENS, gsap, useGSAP } from '../config/animation';

/**
 * Coordinates the Phase 04 Skills section ScrollTrigger choreography:
 * - Stage 01-02: Separator hairline, editorial label, and masked heading reveal
 * - Stage 03-04: Central orbit core + orbital stage entrance
 * - Stage 05-06: Category controls and Bento Grid cards staggered reveal
 * - Stage 07-08: Architecture layers and marquee reveal independently below
 */
export function useSkillsAnimation({ skillsRef, reducedMotion }) {
  useGSAP(
    () => {
      const root = skillsRef.current;
      if (!root) return;

      const line = root.querySelector('[data-skills-line]');
      const eyebrow = root.querySelectorAll('[data-skills-eyebrow]');
      const headingLine = root.querySelector('[data-skills-heading-line]');
      const introCopy = root.querySelectorAll('[data-skills-intro]');
      const orbitStage = root.querySelector('[data-orbit-stage]');
      const orbitCore = root.querySelector('[data-orbit-core]');
      const filterBar = root.querySelector('[data-skills-filter]');
      const bentoCards = root.querySelectorAll('[data-bento-card]');
      const archSection = root.querySelector('[data-arch-section]');
      const archLayers = root.querySelectorAll('[data-arch-layer], [data-arch-support]');
      const marquee = root.querySelector('[data-skills-marquee]');

      if (reducedMotion) {
        gsap.set(
          [
            line,
            eyebrow,
            headingLine,
            introCopy,
            orbitStage,
            orbitCore,
            filterBar,
            bentoCards,
            archSection,
            archLayers,
            marquee,
          ],
          {
            opacity: 1,
            y: 0,
            yPercent: 0,
            scale: 1,
            scaleX: 1,
            clearProps: 'transform',
          }
        );
        return;
      }

      // Stage 01-02: Chapter Header
      const headerTl = gsap.timeline({
        defaults: { ease: ANIMATION_TOKENS.easings.cinematic },
        scrollTrigger: {
          trigger: root,
          start: 'top 82%',
          once: true,
        },
      });

      if (line) {
        headerTl.fromTo(
          line,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.75, transformOrigin: 'left center' }
        );
      }

      if (eyebrow.length) {
        headerTl.fromTo(
          eyebrow,
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.45, clearProps: 'transform' },
          '-=0.5'
        );
      }

      if (headingLine) {
        headerTl.fromTo(
          headingLine,
          { yPercent: 108, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power4.out',
            clearProps: 'transform',
          },
          '-=0.35'
        );
      }

      if (introCopy.length) {
        headerTl.fromTo(
          introCopy,
          { y: 16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.08,
            clearProps: 'transform',
          },
          '-=0.45'
        );
      }

      // Stage 03-04: Orbit Stage & Core
      if (orbitStage) {
        gsap.fromTo(
          orbitStage,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: ANIMATION_TOKENS.easings.cinematic,
            clearProps: 'transform',
            scrollTrigger: {
              trigger: orbitStage,
              start: 'top 85%',
              once: true,
            },
          }
        );
      }

      // Stage 05: Category Filter
      if (filterBar) {
        gsap.fromTo(
          filterBar,
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: ANIMATION_TOKENS.easings.cinematic,
            clearProps: 'transform',
            scrollTrigger: {
              trigger: filterBar,
              start: 'top 88%',
              once: true,
            },
          }
        );
      }

      // Stage 06: Bento Grid Cards
      if (bentoCards.length) {
        gsap.fromTo(
          bentoCards,
          { opacity: 0, y: 22 },
          {
            opacity: 1,
            y: 0,
            duration: 0.58,
            stagger: 0.08,
            ease: ANIMATION_TOKENS.easings.cinematic,
            clearProps: 'transform',
            scrollTrigger: {
              trigger: bentoCards[0],
              start: 'top 86%',
              once: true,
            },
          }
        );
      }

      // Stage 07: Architecture Layers
      if (archSection && archLayers.length) {
        gsap.fromTo(
          archLayers,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            stagger: 0.1,
            ease: ANIMATION_TOKENS.easings.cinematic,
            clearProps: 'transform',
            scrollTrigger: {
              trigger: archSection,
              start: 'top 84%',
              once: true,
            },
          }
        );
      }

      // Stage 08: Marquee Reveal
      if (marquee) {
        gsap.fromTo(
          marquee,
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            ease: ANIMATION_TOKENS.easings.cinematic,
            clearProps: 'transform',
            scrollTrigger: {
              trigger: marquee,
              start: 'top 92%',
              once: true,
            },
          }
        );
      }
    },
    { scope: skillsRef, dependencies: [reducedMotion] }
  );
}
