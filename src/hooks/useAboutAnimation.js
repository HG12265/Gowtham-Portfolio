import { ANIMATION_TOKENS, gsap, useGSAP } from '../config/animation';

/**
 * Coordinates the Phase 03 About section GSAP ScrollTrigger choreography:
 * - Editorial chapter header & masked heading reveal
 * - Portrait curtain sweep + subtle 1.08 -> 1.0 scale + reversible parallax
 * - Staggered biography paragraphs, identity ledger, and numeric count-up
 * - Social links and decorative wordmark reveal
 */
export function useAboutAnimation({ aboutRef, reducedMotion }) {
  useGSAP(
    () => {
      const root = aboutRef.current;
      if (!root) return;

      const line = root.querySelector('[data-about-line]');
      const eyebrow = root.querySelectorAll('[data-about-eyebrow]');
      const headingLine = root.querySelector('[data-about-heading-line]');
      const curtain = root.querySelector('[data-portrait-curtain]');
      const media = root.querySelector('[data-portrait-media]');
      const accents = root.querySelectorAll('[data-portrait-accent]');
      const intro = root.querySelector('[data-about-intro]');
      const paragraphs = root.querySelectorAll('[data-about-paragraph]');
      const interests = root.querySelector('[data-about-interests]');
      const identityRows = root.querySelectorAll('[data-identity-row]');
      const highlightsGroup = root.querySelector('[data-highlights-group]');
      const highlightItems = root.querySelectorAll('[data-highlight-item]');
      const counters = root.querySelectorAll('[data-highlight-counter]');
      const socialItems = root.querySelectorAll('[data-social-item]');
      const wordmarkReveal = root.querySelectorAll('[data-wordmark-reveal]');
      const wordmarkLine = root.querySelectorAll('[data-wordmark-line]');

      if (reducedMotion) {
        if (curtain) {
          gsap.set(curtain, { yPercent: -102, autoAlpha: 0 });
        }
        if (media) {
          gsap.set(media, { scale: 1, yPercent: 0, clearProps: 'transform' });
        }
        gsap.set(
          [
            line,
            eyebrow,
            headingLine,
            accents,
            intro,
            paragraphs,
            interests,
            identityRows,
            highlightItems,
            socialItems,
            wordmarkReveal,
            wordmarkLine,
          ],
          {
            opacity: 1,
            y: 0,
            yPercent: 0,
            scaleX: 1,
            clearProps: 'transform',
          }
        );
        counters.forEach((el) => {
          const target = Number(el.dataset.target || 0);
          const pad = Number(el.dataset.pad || 2);
          el.textContent = String(target).padStart(pad, '0');
        });
        return;
      }

      // 1. Header & Portrait Curtain Choreography
      const headerTl = gsap.timeline({
        defaults: { ease: ANIMATION_TOKENS.easings.cinematic },
        scrollTrigger: {
          trigger: root,
          start: 'top 80%',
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
          '-=0.55'
        );
      }

      if (headingLine) {
        headerTl.fromTo(
          headingLine,
          { yPercent: 108, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.78,
            ease: 'power4.out',
            clearProps: 'transform',
          },
          '-=0.35'
        );
      }

      if (curtain) {
        headerTl.fromTo(
          curtain,
          { yPercent: 0 },
          {
            yPercent: -102,
            duration: 0.9,
            ease: 'power4.inOut',
          },
          '-=0.5'
        );
      }

      if (media) {
        headerTl.fromTo(
          media,
          { scale: 1.08 },
          {
            scale: 1,
            duration: 1.1,
            ease: 'power3.out',
          },
          '<'
        );
      }

      if (accents.length) {
        headerTl.fromTo(
          accents,
          { opacity: 0, scale: 0.8 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.45,
            stagger: 0.08,
            clearProps: 'transform',
          },
          '-=0.45'
        );
      }

      // 2. Restrained Portrait Scroll Parallax (reversible)
      if (media) {
        gsap.fromTo(
          media,
          { yPercent: -2.5 },
          {
            yPercent: 2.5,
            ease: 'none',
            scrollTrigger: {
              trigger: root.querySelector('[data-portrait-root]') || root,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7,
            },
          }
        );
      }

      // 3. Narrative & Identity Stagger
      const narrativeGroup = [intro, ...paragraphs, interests].filter(Boolean);
      if (narrativeGroup.length) {
        gsap.fromTo(
          narrativeGroup,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.62,
            stagger: 0.08,
            ease: ANIMATION_TOKENS.easings.cinematic,
            clearProps: 'transform',
            scrollTrigger: {
              trigger: intro || root,
              start: 'top 84%',
              once: true,
            },
          }
        );
      }

      if (identityRows.length) {
        gsap.fromTo(
          identityRows,
          { y: 14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.48,
            stagger: 0.06,
            ease: ANIMATION_TOKENS.easings.cinematic,
            clearProps: 'transform',
            scrollTrigger: {
              trigger: identityRows[0],
              start: 'top 88%',
              once: true,
            },
          }
        );
      }

      // 4. Highlights & Restrained Count-Up
      if (highlightsGroup && highlightItems.length) {
        gsap.fromTo(
          highlightItems,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.09,
            ease: ANIMATION_TOKENS.easings.cinematic,
            clearProps: 'transform',
            scrollTrigger: {
              trigger: highlightsGroup,
              start: 'top 88%',
              once: true,
            },
          }
        );

        counters.forEach((el) => {
          const target = Number(el.dataset.target || 0);
          const pad = Number(el.dataset.pad || 2);
          const obj = { value: 0 };

          gsap.to(obj, {
            value: target,
            duration: 0.85,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: highlightsGroup,
              start: 'top 88%',
              once: true,
            },
            onUpdate: () => {
              el.textContent = String(Math.round(obj.value)).padStart(pad, '0');
            },
          });
        });
      }

      // 5. Social Links & Decorative Wordmark
      if (socialItems.length) {
        gsap.fromTo(
          socialItems,
          { y: 14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.48,
            stagger: 0.08,
            ease: ANIMATION_TOKENS.easings.cinematic,
            clearProps: 'transform',
            scrollTrigger: {
              trigger: socialItems[0],
              start: 'top 90%',
              once: true,
            },
          }
        );
      }

      if (wordmarkReveal.length) {
        gsap.fromTo(
          wordmarkReveal,
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.65,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: wordmarkReveal[0],
              start: 'top 92%',
              once: true,
            },
          }
        );
      }

      if (wordmarkLine.length) {
        gsap.fromTo(
          wordmarkLine,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.55,
            ease: 'power3.out',
            transformOrigin: 'left center',
            scrollTrigger: {
              trigger: wordmarkLine[0],
              start: 'top 92%',
              once: true,
            },
          }
        );
      }
    },
    { scope: aboutRef, dependencies: [reducedMotion] }
  );
}
