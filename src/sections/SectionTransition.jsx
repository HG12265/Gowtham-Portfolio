import { useRef } from 'react';
import { ArrowUp } from 'lucide-react';
import { gsap, useGSAP } from '../config/animation';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useMotion } from '../hooks/useMotion';
import { BodyText, Button, Heading, MonoLabel } from '../components/common';
import { Container } from '../components/layout';

/**
 * Minimal Phase 02 Editorial Transition Area.
 * Serves as the live scroll destination below the hero and establishes
 * spatial pacing for future Phase 03+ chapters without fabricating personal info.
 */
export function SectionTransition() {
  const sectionRef = useRef(null);
  const { reducedMotion, scrollTo } = useMotion();

  useGSAP(
    () => {
      const root = sectionRef.current;
      if (!root) return;

      const line = root.querySelector('[data-transition-line]');
      const items = root.querySelectorAll('[data-transition-reveal]');

      if (reducedMotion) {
        gsap.set(line, { scaleX: 1 });
        gsap.set(items, { y: 0, opacity: 1 });
        return;
      }

      if (line) {
        gsap.fromTo(
          line,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.9,
            ease: 'power3.out',
            transformOrigin: 'left center',
            scrollTrigger: {
              trigger: root,
              start: 'top 85%',
              once: true,
            },
          }
        );
      }

      if (items.length) {
        gsap.fromTo(
          items,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: root,
              start: 'top 82%',
              once: true,
            },
          }
        );
      }
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  return (
    <section
      id="next-chapter"
      ref={sectionRef}
      aria-labelledby="next-chapter-title"
      className="relative z-10 border-t border-[var(--color-hairline)] bg-[var(--color-secondary-bg)] py-20 sm:py-28 md:py-36"
    >
      <Container>
        <div
          data-transition-line
          className="mb-10 h-px w-full bg-gradient-to-r from-[var(--color-cherry-red)] via-[var(--color-muted-border)] to-transparent"
          aria-hidden="true"
        />

        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <MonoLabel
              data-transition-reveal
              tone="accent"
              className="mb-3 block font-medium"
            >
              {PORTFOLIO_DATA.transition.sectionIndex}
            </MonoLabel>

            <Heading
              id="next-chapter-title"
              data-transition-reveal
              as="h2"
              level="h2"
              className="max-w-2xl"
            >
              {PORTFOLIO_DATA.transition.title}
            </Heading>

            <BodyText
              data-transition-reveal
              size="lead"
              className="mt-4 max-w-xl"
            >
              {PORTFOLIO_DATA.transition.description}
            </BodyText>
          </div>

          <div
            data-transition-reveal
            className="flex md:col-span-4 md:justify-end"
          >
            <Button
              variant="secondary"
              size="md"
              leftIcon={<ArrowUp className="h-4 w-4" aria-hidden="true" />}
              onClick={() => scrollTo('#hero', { offset: 0 })}
            >
              {PORTFOLIO_DATA.transition.backToTopLabel}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
