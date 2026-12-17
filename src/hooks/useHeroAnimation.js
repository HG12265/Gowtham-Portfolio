import { ANIMATION_TOKENS, gsap, useGSAP } from '../config/animation';

/**
 * Coordinates the Hero entrance choreography (synchronized with preloader completion)
 * and the reversible ScrollTrigger exit parallax as the user scrolls downward.
 */
export function useHeroAnimation({
  heroRef,
  scrollProgressRef,
  introComplete,
  reducedMotion,
}) {
  useGSAP(
    () => {
      const root = heroRef.current;
      if (!root || !introComplete) return;

      const eyebrow = root.querySelectorAll('[data-hero-eyebrow]');
      const chars = root.querySelectorAll('[data-kinetic-char]');
      const titleWrap = root.querySelector('[data-hero-title-wrap]');
      const supporting = root.querySelectorAll('[data-hero-supporting]');
      const actions = root.querySelectorAll('[data-hero-actions]');
      const sculpture = root.querySelector('[data-hero-sculpture]');
      const content = root.querySelector('[data-hero-content]');

      if (reducedMotion) {
        gsap.set([eyebrow, chars, supporting, actions, sculpture, content], {
          opacity: 1,
          y: 0,
          yPercent: 0,
          clearProps: 'transform,letterSpacing',
        });
        return;
      }

      // 1. Coordinated Hero Entrance
      const tl = gsap.timeline({
        defaults: { ease: ANIMATION_TOKENS.easings.cinematic },
      });

      tl.fromTo(
        eyebrow,
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.08, clearProps: 'transform' }
      )
        .fromTo(
          chars,
          { yPercent: 115, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.72,
            stagger: 0.04,
            ease: 'power4.out',
            clearProps: 'transform',
          },
          '-=0.35'
        );

      if (titleWrap) {
        tl.fromTo(
          titleWrap,
          { letterSpacing: '0.02em' },
          { letterSpacing: '-0.045em', duration: 0.85, ease: 'power3.out', clearProps: 'letterSpacing' },
          '<'
        );
      }

      if (sculpture) {
        tl.fromTo(
          sculpture,
          { opacity: 0, scale: 0.94 },
          { opacity: 1, scale: 1, duration: 0.9, ease: 'power3.out', clearProps: 'transform' },
          '-=0.65'
        );
      }

      tl.fromTo(
        supporting,
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.55, stagger: 0.08, clearProps: 'transform' },
        '-=0.55'
      ).fromTo(
        actions,
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.08, clearProps: 'transform' },
        '-=0.38'
      );

      // 2. Reversible ScrollTrigger Hero Exit
      if (content) {
        gsap.to(content, {
          y: -44,
          opacity: 0.3,
          ease: 'none',
          scrollTrigger: {
            trigger: root,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.65,
            onUpdate: (self) => {
              if (scrollProgressRef) {
                scrollProgressRef.current = self.progress;
              }
            },
          },
        });
      }

      if (sculpture) {
        gsap.to(sculpture, {
          y: -26,
          ease: 'none',
          scrollTrigger: {
            trigger: root,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.65,
          },
        });
      }
    },
    { scope: heroRef, dependencies: [introComplete, reducedMotion] }
  );
}
