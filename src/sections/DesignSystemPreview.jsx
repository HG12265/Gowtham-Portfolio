import { useRef, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Layers,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import { ANIMATION_TOKENS, gsap, useGSAP } from '../config/animation';
import { useMotion } from '../hooks/useMotion';
import { getGraphicsCapability } from '../utils/webgl';
import {
  COLOR_TOKENS,
  FOUNDATION_MODULES,
  TYPOGRAPHY_SPECIMENS,
} from '../data/designSystem';
import {
  BodyText,
  Button,
  DisplayText,
  Heading,
  MonoLabel,
  Monogram,
  SectionHeading,
  SurfaceCard,
} from '../components/common';
import { Reveal } from '../components/animations';
import { Container, SectionWrapper } from '../components/layout';

/**
 * Temporary Phase 01 Design System Preview.
 * Demonstrates Crimson Noir visual identity, tokens, typography, and foundations
 * without fabricating personal bio, skills, projects, or final production sections.
 */
export function DesignSystemPreview() {
  const heroRef = useRef(null);
  const { reducedMotion, scrollTo } = useMotion();
  const [graphics] = useState(() => getGraphicsCapability(reducedMotion));
  const [copiedHex, setCopiedHex] = useState('');
  const [cardVariant, setCardVariant] = useState('interactive');

  useGSAP(
    () => {
      if (!heroRef.current) return;
      const items = heroRef.current.querySelectorAll('[data-hero-reveal]');

      if (reducedMotion) {
        gsap.set(items, { opacity: 1, y: 0, clearProps: 'transform' });
        return;
      }

      gsap.fromTo(
        items,
        { opacity: 0, y: 22 },
        {
          opacity: 1,
          y: 0,
          duration: ANIMATION_TOKENS.durations.slow,
          stagger: ANIMATION_TOKENS.stagger.base,
          ease: ANIMATION_TOKENS.easings.cinematic,
          clearProps: 'transform',
        }
      );
    },
    { scope: heroRef, dependencies: [reducedMotion] }
  );

  const handleCopyHex = async (hex) => {
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(hex);
      }
      setCopiedHex(hex);
      window.setTimeout(() => {
        setCopiedHex((prev) => (prev === hex ? '' : prev));
      }, 1600);
    } catch {
      setCopiedHex(hex);
    }
  };

  const scrollToSection = (id) => {
    scrollTo(`#${id}`);
  };

  return (
    <div className="relative z-[var(--z-content)]">
      {/* Top Identity Strip */}
      <header className="border-b border-[var(--color-hairline)] bg-[var(--color-jet-black)]/85 backdrop-blur-sm">
        <Container className="flex min-h-[68px] flex-wrap items-center justify-between gap-4 py-3">
          <div className="flex items-center gap-3.5">
            <Monogram size="sm" />
            <div className="flex flex-col">
              <span className="font-[var(--font-display)] text-sm font-bold tracking-[0.06em] text-[var(--color-primary-text)]">
                GOWTHAM<span className="text-[var(--color-cherry-red)]">.</span>
              </span>
              <MonoLabel tone="muted" className="text-[11px]">
                CRIMSON NOIR // SYSTEM PREVIEW
              </MonoLabel>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <span
              className="inline-block h-2 w-2 rounded-full bg-[var(--color-cherry-red)]"
              aria-hidden="true"
            />
            <MonoLabel tone="primary">PHASE 01 — FOUNDATION</MonoLabel>
          </div>
        </Container>
      </header>

      {/* Hero / Brand Statement */}
      <SectionWrapper id="identity" ariaLabelledBy="preview-hero-title">
        <div ref={heroRef} className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div data-hero-reveal className="mb-5 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-[var(--radius-pill)] border border-[var(--color-cherry-border)] bg-[var(--color-cherry-tint)] px-3.5 py-1">
                <Sparkles className="h-3.5 w-3.5 text-[var(--color-highlight-red)]" aria-hidden="true" />
                <MonoLabel tone="accent">CRIMSON NOIR DESIGN SYSTEM</MonoLabel>
              </span>
              <MonoLabel tone="muted">v0.1.0 // TEMPORARY PREVIEW</MonoLabel>
            </div>

            <DisplayText id="preview-hero-title" data-hero-reveal className="break-words">
              GOWTHAM<span className="text-[var(--color-cherry-red)]">.</span>
            </DisplayText>

            <BodyText data-hero-reveal size="lead" className="mt-5 max-w-2xl">
              Visual foundation, design tokens, typography hierarchy, and motion architecture
              prepared for upcoming phases. Personal narrative and production sections remain
              intentionally unpopulated in Phase 01.
            </BodyText>

            <div data-hero-reveal className="mt-8 flex flex-wrap items-center gap-3.5">
              <Button
                variant="primary"
                size="lg"
                rightIcon={<ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
                onClick={() => scrollToSection('tokens')}
              >
                Inspect Colour Tokens
              </Button>
              <Button
                variant="secondary"
                size="lg"
                onClick={() => scrollToSection('components')}
              >
                Preview Components
              </Button>
            </div>
          </div>

          <div data-hero-reveal className="lg:col-span-4">
            <SurfaceCard variant="accent" padding="md">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <MonoLabel tone="accent">FOUNDATION STATUS</MonoLabel>
                  <Heading as="h2" level="h3" className="mt-1.5">
                    Phase 01 Active
                  </Heading>
                </div>
                <ShieldCheck
                  className="h-5 w-5 shrink-0 text-[var(--color-cherry-red)]"
                  aria-hidden="true"
                />
              </div>

              <dl className="mt-5 space-y-3 border-t border-[var(--color-hairline)] pt-4 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-[var(--color-secondary-text)]">Colour Ratio</dt>
                  <dd className="font-[var(--font-mono)] text-xs text-[var(--color-primary-text)]">
                    65% / 25% / 10%
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-[var(--color-secondary-text)]">Motion Mode</dt>
                  <dd className="font-[var(--font-mono)] text-xs text-[var(--color-primary-text)]">
                    {reducedMotion ? 'REDUCED' : 'LENIS + GSAP'}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-[var(--color-secondary-text)]">WebGL Probe</dt>
                  <dd className="font-[var(--font-mono)] text-xs text-[var(--color-primary-text)]">
                    {graphics.supported
                      ? graphics.webgl2
                        ? 'WEBGL2 READY'
                        : 'WEBGL1 READY'
                      : 'FALLBACK'}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-[var(--color-secondary-text)]">Next Milestone</dt>
                  <dd className="font-[var(--font-mono)] text-xs text-[var(--color-highlight-red)]">
                    AWAITING APPROVAL
                  </dd>
                </div>
              </dl>
            </SurfaceCard>
          </div>
        </div>
      </SectionWrapper>

      {/* Colour System Swatches */}
      <SectionWrapper id="tokens" surface="secondary" ariaLabelledBy="tokens-heading">
        <Reveal mode="scroll">
          <SectionHeading
            index="01"
            eyebrow="BRAND PALETTE & RATIO"
            titleId="tokens-heading"
            title="Crimson Noir Colour System"
            description="Ten calibrated CSS custom properties balancing deep obsidian space, quiet smoke neutrals, and controlled cherry-red accents."
          />

          {/* 65 / 25 / 10 Distribution Bar */}
          <div className="mb-8 rounded-[var(--radius-md)] border border-[var(--color-muted-border)] bg-[var(--color-jet-black)] p-4">
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
              <MonoLabel tone="muted">VISUAL DISTRIBUTION TARGET</MonoLabel>
              <MonoLabel tone="primary">65% JET BLACK · 25% SMOKE/NEUTRAL · 10% CHERRY RED</MonoLabel>
            </div>
            <div
              className="flex h-3 w-full overflow-hidden rounded-[var(--radius-pill)] border border-[var(--color-muted-border)]"
              role="img"
              aria-label="Color distribution bar: 65 percent Jet Black, 25 percent Smoke Gray and neutrals, 10 percent Cherry Red"
            >
              <div className="h-full w-[65%] bg-[#080808]" title="65% Jet Black" />
              <div className="h-full w-[25%] bg-[#292929]" title="25% Smoke Gray & Neutrals" />
              <div className="h-full w-[10%] bg-[#D2042D]" title="10% Cherry Red" />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {COLOR_TOKENS.map((token) => {
              const isCopied = copiedHex === token.hex;
              return (
                <SurfaceCard
                  key={token.variable}
                  variant="interactive"
                  padding="none"
                  className="overflow-hidden"
                >
                  <div
                    className="h-24 w-full border-b border-[var(--color-muted-border)]"
                    style={{ backgroundColor: token.hex }}
                  />
                  <div className="p-4">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-[var(--font-display)] text-sm font-semibold text-[var(--color-primary-text)]">
                          {token.name}
                        </h3>
                        <MonoLabel tone="muted" className="mt-0.5 block text-[11px]">
                          {token.group}
                        </MonoLabel>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopyHex(token.hex)}
                        aria-label={`Copy hex value ${token.hex} for ${token.name}`}
                        className="inline-flex min-h-[36px] min-w-[36px] cursor-pointer items-center justify-center rounded-[var(--radius-sm)] border border-[var(--color-muted-border)] bg-[var(--color-secondary-bg)] px-2 text-[var(--color-secondary-text)] transition-colors hover:border-[var(--color-cherry-red)] hover:text-[var(--color-primary-text)]"
                      >
                        {isCopied ? (
                          <Check className="h-3.5 w-3.5 text-[var(--color-highlight-red)]" aria-hidden="true" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-2 border-t border-[var(--color-hairline)] pt-2.5">
                      <code className="font-[var(--font-mono)] text-xs text-[var(--color-primary-text)]">
                        {token.hex}
                      </code>
                      <span className="truncate font-[var(--font-mono)] text-[11px] text-[var(--color-secondary-text)]">
                        {token.variable}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--color-secondary-text)]">
                      {token.role}
                    </p>
                  </div>
                </SurfaceCard>
              );
            })}
          </div>
        </Reveal>
      </SectionWrapper>

      {/* Typography Hierarchy */}
      <SectionWrapper id="typography" ariaLabelledBy="typography-heading">
        <Reveal mode="scroll">
          <SectionHeading
            index="02"
            eyebrow="EDITORIAL & TECHNICAL TYPE"
            titleId="typography-heading"
            title="Typography System"
            description="Fluid type scale pairing Space Grotesk for architectural headings, Manrope for body readability, and JetBrains Mono for technical instrumentation."
          />

          <div className="grid gap-5">
            {TYPOGRAPHY_SPECIMENS.map((item) => (
              <SurfaceCard key={item.family} variant="default" padding="lg">
                <div className="grid gap-6 md:grid-cols-12 md:items-center">
                  <div className="md:col-span-4">
                    <MonoLabel tone="accent">{item.token}</MonoLabel>
                    <Heading as="h3" level="h3" className="mt-1">
                      {item.family}
                    </Heading>
                    <BodyText size="small" className="mt-1">
                      {item.role}
                    </BodyText>
                    <MonoLabel tone="muted" className="mt-3 block text-[11px]">
                      {item.spec}
                    </MonoLabel>
                  </div>

                  <div className="border-t border-[var(--color-hairline)] pt-5 md:col-span-8 md:border-t-0 md:border-l md:pt-0 md:pl-8">
                    {item.previewType === 'display' && (
                      <p className="font-[var(--font-display)] text-[length:var(--text-h1)] leading-[1.06] font-bold tracking-[var(--tracking-display)] text-[var(--color-primary-text)]">
                        {item.sample}
                      </p>
                    )}
                    {item.previewType === 'body' && (
                      <p className="font-[var(--font-sans)] text-[length:var(--text-lead)] leading-[1.6] text-[var(--color-primary-text)]">
                        {item.sample}
                      </p>
                    )}
                    {item.previewType === 'mono' && (
                      <p className="font-[var(--font-mono)] text-sm tracking-[0.08em] break-words text-[var(--color-highlight-red)] sm:text-base">
                        {item.sample}
                      </p>
                    )}
                  </div>
                </div>
              </SurfaceCard>
            ))}
          </div>
        </Reveal>
      </SectionWrapper>

      {/* Interactive Foundation Components */}
      <SectionWrapper id="components" surface="secondary" ariaLabelledBy="components-heading">
        <Reveal mode="scroll">
          <SectionHeading
            index="03"
            eyebrow="REUSABLE PRIMITIVES"
            titleId="components-heading"
            title="Buttons & SurfaceCard"
            description="Accessible interactive foundations built with visible keyboard focus rings, 44px+ touch targets, and restrained elevation."
          />

          <div className="grid gap-6 lg:grid-cols-12">
            {/* Button Showcase */}
            <SurfaceCard variant="default" padding="lg" className="lg:col-span-6">
              <div className="flex items-center gap-2.5">
                <SlidersHorizontal
                  className="h-4 w-4 text-[var(--color-cherry-red)]"
                  aria-hidden="true"
                />
                <MonoLabel tone="primary">BUTTON SPECIMENS</MonoLabel>
              </div>
              <BodyText size="small" className="mt-2">
                Primary actions use Cherry Red sparingly; secondary actions rest on Elevated
                Surface with Muted Borders that sharpen on hover or keyboard focus.
              </BodyText>

              <div className="mt-6 flex flex-wrap items-center gap-3.5">
                <Button
                  variant="primary"
                  onClick={() => setCardVariant('accent')}
                >
                  Primary Action
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => setCardVariant('interactive')}
                >
                  Secondary Action
                </Button>
                <Button
                  variant="ghost"
                  onClick={() => setCardVariant('default')}
                >
                  Ghost Action
                </Button>
              </div>

              <div className="mt-6 border-t border-[var(--color-hairline)] pt-4">
                <MonoLabel tone="muted">
                  ACTIVE SAMPLE CARD VARIANT: {cardVariant.toUpperCase()}
                </MonoLabel>
              </div>
            </SurfaceCard>

            {/* Sample SurfaceCard */}
            <SurfaceCard variant={cardVariant} padding="lg" className="lg:col-span-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <Monogram size="md" />
                  <div>
                    <MonoLabel tone="accent">SAMPLE SURFACECARD</MonoLabel>
                    <Heading as="h3" level="h3" className="mt-0.5">
                      Modular Card Container
                    </Heading>
                  </div>
                </div>
                <Layers className="h-5 w-5 shrink-0 text-[var(--color-secondary-text)]" aria-hidden="true" />
              </div>

              <BodyText className="mt-4">
                Prepared for future Bento grids, case study previews, and technical telemetry
                without relying on mouse-hover-only interactions or heavy blur filters.
              </BodyText>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {FOUNDATION_MODULES.map((mod) => (
                  <div
                    key={mod.code}
                    className="rounded-[var(--radius-sm)] border border-[var(--color-muted-border)] bg-[var(--color-secondary-bg)] p-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <MonoLabel tone="accent">{mod.code}</MonoLabel>
                      <MonoLabel tone="muted">{mod.status}</MonoLabel>
                    </div>
                    <p className="mt-1.5 font-[var(--font-display)] text-sm font-medium text-[var(--color-primary-text)]">
                      {mod.title}
                    </p>
                    <p className="mt-1 text-xs text-[var(--color-secondary-text)]">
                      {mod.detail}
                    </p>
                  </div>
                ))}
              </div>
            </SurfaceCard>
          </div>
        </Reveal>
      </SectionWrapper>

      {/* Footer */}
      <footer className="border-t border-[var(--color-hairline)] bg-[var(--color-jet-black)] py-8">
        <Container className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <Monogram size="sm" />
            <MonoLabel tone="muted">
              GOWTHAM PORTFOLIO // PHASE 01 DESIGN SYSTEM PREVIEW
            </MonoLabel>
          </div>
          <MonoLabel tone="accent">
            PHASE 02 LOCKED UNTIL MANUAL APPROVAL
          </MonoLabel>
        </Container>
      </footer>
    </div>
  );
}
