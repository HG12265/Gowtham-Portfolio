import { useEffect, useRef } from 'react';
import { gsap } from '../../config/animation';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { useMotion } from '../../hooks/useMotion';
import { usePointerPosition } from '../../hooks/usePointerPosition';

const AMBIENT_PARTICLES = [
  { left: '14%', top: '26%', size: 2, duration: '8s', delay: '0s' },
  { left: '28%', top: '72%', size: 2, duration: '11s', delay: '1.4s' },
  { left: '62%', top: '22%', size: 2, duration: '9.5s', delay: '0.8s' },
  { left: '78%', top: '64%', size: 3, duration: '12s', delay: '2.2s' },
  { left: '86%', top: '34%', size: 2, duration: '10s', delay: '1.1s' },
  { left: '44%', top: '82%', size: 2, duration: '9s', delay: '2.8s' },
];

/**
 * Crimson Noir Atmospheric Backdrop.
 * Layered Jet Black void, subtle cherry-red radial studio glow, smoke gradients,
 * controlled vignette, static grain, minimal ambient particles, and fine-pointer spotlight.
 */
export function AmbientBackdrop() {
  const spotlightRef = useRef(null);
  const { reducedMotion } = useMotion();
  const isDesktop = useMediaQuery('(min-width: 768px)');
  const { pointerRef, enabled: pointerEnabled } = usePointerPosition();

  useEffect(() => {
    const el = spotlightRef.current;
    if (!el || !pointerEnabled) {
      if (el) el.style.setProperty('--pointer-active', '0');
      return undefined;
    }

    let currentX = 50;
    let currentY = 45;
    let currentOpacity = 0;

    const tick = () => {
      const target = pointerRef.current;
      const targetOpacity = target.active ? 1 : 0;

      currentX += (target.viewportX - currentX) * 0.08;
      currentY += (target.viewportY - currentY) * 0.08;
      currentOpacity += (targetOpacity - currentOpacity) * 0.08;

      el.style.setProperty('--pointer-x', `${currentX.toFixed(2)}%`);
      el.style.setProperty('--pointer-y', `${currentY.toFixed(2)}%`);
      el.style.setProperty('--pointer-active', currentOpacity.toFixed(3));
    };

    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
    };
  }, [pointerEnabled, pointerRef]);

  const showParticles = isDesktop && !reducedMotion;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[var(--z-backdrop)] overflow-hidden"
    >
      {/* Subtle cherry-red studio lighting right-of-center behind 3D sculpture */}
      <div
        data-ambient-glow
        className="absolute -top-32 right-[-12%] h-[30rem] w-[30rem] rounded-full opacity-40 md:top-[-8%] md:right-[-4%] md:h-[46rem] md:w-[46rem]"
        style={{
          background:
            'radial-gradient(circle at center, rgba(210, 4, 45, 0.24) 0%, rgba(144, 0, 31, 0.09) 42%, transparent 72%)',
        }}
      />

      {/* Restrained smoke-gray atmospheric depth lower-left */}
      <div
        className="absolute -bottom-44 left-[-16%] h-[26rem] w-[26rem] rounded-full opacity-30 md:h-[40rem] md:w-[40rem]"
        style={{
          background:
            'radial-gradient(circle at center, rgba(41, 41, 41, 0.36) 0%, rgba(144, 0, 31, 0.1) 46%, transparent 74%)',
        }}
      />

      {/* Fine-pointer cherry-red spotlight (desktop fine pointers only) */}
      <div
        ref={spotlightRef}
        className="cn-pointer-spotlight absolute inset-0"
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

      {/* Restrained ambient particles (desktop & full motion only) */}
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
      <div className="cn-film-grain absolute inset-0 opacity-55" />
    </div>
  );
}
