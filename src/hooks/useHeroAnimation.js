import { ANIMATION_TOKENS, gsap, useGSAP } from '../config/animation';

/**
 * Coordinates the refined Hero entrance choreography (synchronized with preloader completion)
 * and the reversible ScrollTrigger exit parallax as the user scrolls downward.
 */
export function useHeroAnimation({
  heroRef,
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
      const designation = root.querySelector('[data-hero-designation]');
      const supporting = root.querySelectorAll('[data-hero-supporting]');
      const actions = root.querySelectorAll('[data-hero-actions]');
      const socials = root.querySelector('[data-hero-socials]');
      const scrollCue = root.querySelector('[data-hero-scroll]');
      const workspace = root.querySelector('[data-hero-workspace]');
      const content = root.querySelector('[data-hero-content]');

      if (reducedMotion) {
        gsap.set(
          [
            eyebrow,
            chars,
            designation,
            supporting,
            actions,
            socials,
            scrollCue,
            workspace,
            content,
          ],
          {
            opacity: 1,
            y: 0,
            yPercent: 0,
            clearProps: 'transform,letterSpacing',
          }
        );
        return;
      }

      // 1. Coordinated Hero Entrance
      const tl = gsap.timeline({
        defaults: { ease: ANIMATION_TOKENS.easings.cinematic },
      });

      tl.fromTo(
        eyebrow,
        { y: 10, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.38, clearProps: 'transform' }
      ).fromTo(
        chars,
        { yPercent: 108, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.56,
          stagger: 0.032,
          ease: 'power4.out',
          clearProps: 'transform',
        },
        '-=0.24'
      );

      if (titleWrap) {
        tl.fromTo(
          titleWrap,
          { letterSpacing: '0.01em' },
          {
            letterSpacing: '-0.03em',
            duration: 0.65,
            ease: 'power3.out',
            clearProps: 'letterSpacing',
          },
          '<'
        );
      }

      if (designation) {
        tl.fromTo(
          designation,
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.45, clearProps: 'transform' },
          '-=0.38'
        );
      }

      tl.fromTo(
        supporting,
        { y: 14, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.06,
          clearProps: 'transform',
        },
        '-=0.34'
      ).fromTo(
        actions,
        { y: 14, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.42,
          stagger: 0.06,
          clearProps: 'transform',
        },
        '-=0.3'
      );

      if (socials) {
        tl.fromTo(
          socials,
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.38, clearProps: 'transform' },
          '-=0.24'
        );
      }

      if (scrollCue) {
        tl.fromTo(
          scrollCue,
          { y: 10, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.35, clearProps: 'transform' },
          '-=0.2'
        );
      }

      // 2. Reversible ScrollTrigger Hero Exit
      if (content) {
        gsap.to(content, {
          y: -36,
          opacity: 0.35,
          ease: 'none',
          scrollTrigger: {
            trigger: root,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.65,
          },
        });
      }

      if (workspace) {
        gsap.to(workspace, {
          y: -22,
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
