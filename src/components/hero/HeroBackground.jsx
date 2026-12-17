import { useMemo } from 'react';
import { cn } from '../../utils/cn';

const EMBER_PARTICLES = [
  { left: '61%', top: '19%', size: 2, color: '#FB7185', opacity: 0.42, duration: '9s', delay: '0s' },
  { left: '68%', top: '14%', size: 2, color: '#FFFFFF', opacity: 0.28, duration: '11s', delay: '1.2s' },
  { left: '77%', top: '23%', size: 3, color: '#FB7185', opacity: 0.36, duration: '10.5s', delay: '0.6s' },
  { left: '89%', top: '20%', size: 2, color: '#FFFFFF', opacity: 0.26, duration: '12s', delay: '2.1s' },
  { left: '93%', top: '38%', size: 2, color: '#FB7185', opacity: 0.38, duration: '8.5s', delay: '1.5s' },
  { left: '60%', top: '62%', size: 2, color: '#FFFFFF', opacity: 0.25, duration: '10s', delay: '2.4s' },
  { left: '67%', top: '78%', size: 3, color: '#FB7185', opacity: 0.34, duration: '11.5s', delay: '0.9s' },
  { left: '81%', top: '76%', size: 2, color: '#FFFFFF', opacity: 0.24, duration: '9.5s', delay: '1.8s' },
  { left: '90%', top: '67%', size: 2, color: '#FB7185', opacity: 0.4, duration: '10.2s', delay: '0.3s' },
  { left: '73%', top: '48%', size: 2, color: '#FFFFFF', opacity: 0.2, duration: '13s', delay: '2.8s' },
];

/**
 * Generates 14 smooth parallel contour wave paths flowing diagonally
 * from mid-left across center toward the right-side code editor card.
 */
function buildContourWaves(count = 14) {
  return Array.from({ length: count }, (_, idx) => {
    const t = idx / (count - 1);
    const startY = 430 + idx * 17;
    const ctrl1Y = 580 + idx * 14 - Math.sin(t * Math.PI) * 34;
    const ctrl2Y = 210 + idx * 13 + Math.cos(t * Math.PI) * 22;
    const endY = 270 + idx * 16;

    // Gentle opacity arc peaking cleanly through the middle contours (0.08 -> 0.15)
    const opacity = Number((0.08 + Math.sin(t * Math.PI) * 0.07).toFixed(3));

    return {
      id: `wave-${idx}`,
      d: `M -100 ${startY} C 360 ${ctrl1Y}, 840 ${ctrl2Y}, 1540 ${endY}`,
      opacity,
    };
  });
}

/**
 * Layered Dark-Mode Hero Background.
 * Pure CSS/Tailwind + inline SVG (zero canvas libraries), pointer-events-none,
 * and respects offscreen / tab-hidden / reduced-motion suspension.
 */
export function HeroBackground({
  inView = true,
  isPageVisible = true,
  reducedMotion = false,
}) {
  const waves = useMemo(() => buildContourWaves(14), []);
  const pauseParticles = !inView || !isPageVisible || reducedMotion;

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#08080A]',
        pauseParticles && 'cn-hero-bg-paused'
      )}
    >
      {/* 2. Subtle Architectural Grid (48px x 48px, rgba(255,255,255,0.035)) */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255, 255, 255, 0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.035) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* 3. Flowing Abstract SVG Wave Mesh (14 contour lines, #71717A -> #E11D48) */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="heroWaveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#71717A" stopOpacity="0.45" />
            <stop offset="48%" stopColor="#71717A" stopOpacity="0.85" />
            <stop offset="82%" stopColor="#E11D48" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#E11D48" stopOpacity="0.55" />
          </linearGradient>
        </defs>

        {waves.map((wave) => (
          <path
            key={wave.id}
            d={wave.d}
            stroke="url(#heroWaveGradient)"
            strokeWidth="1"
            strokeOpacity={wave.opacity}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>

      {/* 4a. Primary Soft Radial Crimson Glow behind right-side code card & upper-right */}
      <div
        className="absolute -top-20 right-[-8%] h-[34rem] w-[34rem] rounded-full blur-3xl md:top-[4%] md:right-[2%] md:h-[42rem] md:w-[42rem]"
        style={{
          background:
            'radial-gradient(circle at center, rgba(225, 29, 72, 0.18) 0%, rgba(225, 29, 72, 0.06) 45%, transparent 72%)',
        }}
      />

      {/* 4b. Secondary Soft Crimson Glow in bottom-left behind Scroll to Explore */}
      <div
        className="absolute -bottom-28 -left-24 h-[24rem] w-[24rem] rounded-full blur-3xl md:h-[32rem] md:w-[32rem]"
        style={{
          background:
            'radial-gradient(circle at center, rgba(225, 29, 72, 0.12) 0%, rgba(225, 29, 72, 0.03) 48%, transparent 74%)',
        }}
      />

      {/* 4c. Faint Angled Volumetric Spotlight / Beam from top-center toward code card */}
      <div
        className="absolute -top-24 left-[36%] h-[130%] w-[38rem] origin-top rotate-[24deg] blur-2xl"
        style={{
          background:
            'linear-gradient(180deg, rgba(255, 255, 255, 0.03) 0%, rgba(255, 255, 255, 0.014) 48%, transparent 82%)',
        }}
      />

      {/* 5a. Subtle Dot-Matrix Fade in bottom-left corner */}
      <div
        className="absolute bottom-0 left-0 h-64 w-80 opacity-60 sm:h-80 sm:w-[28rem]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(255, 255, 255, 0.16) 1px, transparent 1px)',
          backgroundSize: '14px 14px',
          maskImage:
            'radial-gradient(ellipse 85% 85% at 0% 100%, black 0%, transparent 72%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 85% 85% at 0% 100%, black 0%, transparent 72%)',
        }}
      />

      {/* 5b. 10 Tiny Floating Dust/Ember Particles around right-side code card */}
      {!reducedMotion && (
        <div className="hidden sm:block">
          {EMBER_PARTICLES.map((p, index) => (
            <span
              key={index}
              className="cn-hero-ember absolute rounded-full"
              style={{
                left: p.left,
                top: p.top,
                width: `${p.size}px`,
                height: `${p.size}px`,
                backgroundColor: p.color,
                opacity: p.opacity,
                '--ember-duration': p.duration,
                '--ember-delay': p.delay,
              }}
            />
          ))}
        </div>
      )}

      {/* Soft bottom vignette so Hero blends seamlessly into About */}
      <div
        className="absolute inset-x-0 bottom-0 h-28"
        style={{
          background:
            'linear-gradient(to bottom, transparent 0%, rgba(8, 8, 10, 0.75) 100%)',
        }}
      />
    </div>
  );
}
