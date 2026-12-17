import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

let pluginsRegistered = false;

/**
 * Registers GSAP plugins once across the application lifecycle.
 */
export function registerAnimationPlugins() {
  if (pluginsRegistered || typeof window === 'undefined') {
    return;
  }

  gsap.registerPlugin(ScrollTrigger, useGSAP);
  gsap.defaults({
    ease: 'power3.out',
    duration: 0.75,
  });

  ScrollTrigger.config({
    ignoreMobileResize: true,
  });

  pluginsRegistered = true;
}

export const ANIMATION_TOKENS = {
  durations: {
    instant: 0.01,
    fast: 0.25,
    base: 0.55,
    slow: 0.85,
    cinematic: 1.1,
  },
  easings: {
    cinematic: 'power3.out',
    expoOut: 'expo.out',
    smoothInOut: 'power2.inOut',
  },
  stagger: {
    tight: 0.05,
    base: 0.08,
    editorial: 0.12,
  },
  scrollTriggerDefaults: {
    start: 'top 88%',
    once: true,
  },
};

export const LENIS_OPTIONS = {
  duration: 1.15,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  orientation: 'vertical',
  gestureOrientation: 'vertical',
  smoothWheel: true,
  wheelMultiplier: 0.95,
  touchMultiplier: 1,
  syncTouch: false,
  autoRaf: false,
};

export { gsap, ScrollTrigger, useGSAP };
