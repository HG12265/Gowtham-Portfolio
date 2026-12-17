import { ANIMATION_TOKENS, gsap } from '../config/animation';

export function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Runs a clean entrance animation on target element(s).
 * Respects reduced-motion by applying final state immediately.
 */
export function animateEntrance(targets, options = {}) {
  const {
    y = 20,
    opacity = 0,
    duration = ANIMATION_TOKENS.durations.base,
    delay = 0,
    stagger = ANIMATION_TOKENS.stagger.base,
    ease = ANIMATION_TOKENS.easings.cinematic,
    reducedMotion = prefersReducedMotion(),
  } = options;

  if (!targets) return null;

  if (reducedMotion) {
    return gsap.set(targets, { y: 0, opacity: 1, clearProps: 'transform' });
  }

  return gsap.fromTo(
    targets,
    { y, opacity },
    {
      y: 0,
      opacity: 1,
      duration,
      delay,
      stagger,
      ease,
      clearProps: 'transform',
    }
  );
}

/**
 * Runs a ScrollTrigger-backed reveal for elements below the fold.
 */
export function animateScrollReveal(target, trigger, options = {}) {
  const {
    y = 24,
    duration = ANIMATION_TOKENS.durations.base,
    delay = 0,
    ease = ANIMATION_TOKENS.easings.cinematic,
    start = ANIMATION_TOKENS.scrollTriggerDefaults.start,
    once = ANIMATION_TOKENS.scrollTriggerDefaults.once,
    reducedMotion = prefersReducedMotion(),
  } = options;

  if (!target) return null;

  if (reducedMotion) {
    return gsap.set(target, { y: 0, opacity: 1, clearProps: 'transform' });
  }

  return gsap.fromTo(
    target,
    { y, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration,
      delay,
      ease,
      clearProps: 'transform',
      scrollTrigger: {
        trigger: trigger || target,
        start,
        once,
      },
    }
  );
}
