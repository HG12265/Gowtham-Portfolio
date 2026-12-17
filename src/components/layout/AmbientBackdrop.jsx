import { useMediaQuery } from '../../hooks/useMediaQuery';
import { useMotion } from '../../hooks/useMotion';
import { usePageVisibility } from '../../hooks/usePageVisibility';

const AMBIENT_PARTICLES = [
  { left: '14%', top: '26%', size: 2, duration: '8s', delay: '0s' },
  { left: '28%', top: '72%', size: 2, duration: '11s', delay: '1.4s' },
  { left: '62%', top: '22%', size: 2, duration: '9.5s', delay: '0.8s' },
  { left: '78%', top: '64%', size: 3, duration: '12s', delay: '2.2s' },
  { left: '86%', top: '34%', size: 2, duration: '10s', delay: '1.1s' },
];

/**
 * Lightweight Crimson Noir Atmospheric Backdrop.
 * Uses pure static radial depth, restrained grid, vignette, and optional
 * CSS-only particles (paused when tab is hidden or reduced-motion is enabled),
 * with zero per-frame JavaScript ticker callbacks or gradient repaints.
 */
export function AmbientBackdrop() {
  const { reducedMotion } = useMotion();
  const isDesktop = useMediaQuery('(min-width: 768px)');
  const isPageVisible = usePageVisibility();

  const showParticles = isDesktop && !reducedMotion && isPageVisible;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[var(--z-backdrop)] overflow-hidden"
    >
      {/* Subtle static cherry-red studio wash */}
      <div
        className="absolute -top-32 right-[-12%] h-[30rem] w-[30rem] rounded-full opacity-35 md:top-[-8%] md:right-[-4%] md:h-[44rem] md:w-[44rem]"
        style={{
          background:
            'radial-gradient(circle at center, rgba(210, 4, 45, 0.22) 0%, rgba(144, 0, 31, 0.08) 42%, transparent 72%)',
        }}
      />

      {/* Restrained smoke-gray depth lower-left */}
      <div
        className="absolute -bottom-44 left-[-16%] h-[26rem] w-[26rem] rounded-full opacity-25 md:h-[38rem] md:w-[38rem]"
        style={{
          background:
            'radial-gradient(circle at center, rgba(41, 41, 41, 0.34) 0%, rgba(144, 0, 31, 0.08) 46%, transparent 74%)',
        }}
      />

      {/* Subtle architectural grid kept understated behind typography */}
      <div
        className="absolute inset-0 opacity-[0.014]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #f5f5f5 1px, transparent 1px), linear-gradient(to bottom, #f5f5f5 1px, transparent 1px)',
          backgroundSize: '84px 84px',
        }}
      />

      {/* Minimal ambient particles (desktop & visible tab & full motion only) */}
      {showParticles && (
        <div className="absolute inset-0">
          {AMBIENT_PARTICLES.map((particle, idx) => (
            <span
              key={idx}
              className="cn-particle absolute rounded-full bg-[var(--color-highlight-red)]"
              style={{
                left: particle.left,
                top: particle.top,
                width: `${particle.size}px`,
                height: `${particle.size}px`,
                '--particle-duration': particle.duration,
                '--particle-delay': particle.delay,
              }}
            />
          ))}
        </div>
      )}

      {/* Controlled edge vignette preserving high contrast */}
      <div className="cn-vignette absolute inset-0" />

      {/* Fine static film grain */}
      <div className="cn-film-grain absolute inset-0 opacity-50" />
    </div>
  );
}
