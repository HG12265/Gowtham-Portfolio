import { useEffect, useRef, useState } from 'react';
import { gsap } from '../../config/animation';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { useMotion } from '../../hooks/useMotion';
import { cn } from '../../utils/cn';
import { MonoLabel, Monogram } from '../common';

/**
 * Reusable Cinematic Portrait Frame.
 * Displays Gowtham's verified Crimson Noir portrait with 4:5 aspect ratio,
 * masked GSAP curtain reveal hooks, subtle cherry-red lighting overlays,
 * fine-pointer tilt on desktop, and a graceful custom G. monogram fallback
 * whenever the image asset is missing or fails to load.
 */
export function PortraitFrame({
  src,
  alt = 'Portrait of G. Gowtham',
  width = 1122,
  height = 1402,
  caption,
  className,
}) {
  const { reducedMotion } = useMotion();
  const hasFinePointer = useMediaQuery('(hover: hover) and (pointer: fine)');
  const enablePointer = hasFinePointer && !reducedMotion;

  const [hasError, setHasError] = useState(false);
  const frameRef = useRef(null);
  const tiltRef = useRef(null);

  const showImage = Boolean(src) && !hasError;

  useEffect(() => {
    const frame = frameRef.current;
    const tilt = tiltRef.current;
    if (!frame || !tilt || !enablePointer) {
      if (tilt) {
        gsap.set(tilt, { rotateX: 0, rotateY: 0 });
      }
      return undefined;
    }

    const rotXTo = gsap.quickTo(tilt, 'rotateX', {
      duration: 0.6,
      ease: 'power3.out',
    });
    const rotYTo = gsap.quickTo(tilt, 'rotateY', {
      duration: 0.6,
      ease: 'power3.out',
    });

    const handleMove = (event) => {
      const rect = frame.getBoundingClientRect();
      const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      rotYTo(nx * 3.2);
      rotXTo(-ny * 3.2);
    };

    const handleLeave = () => {
      rotXTo(0);
      rotYTo(0);
    };

    frame.addEventListener('pointermove', handleMove);
    frame.addEventListener('pointerleave', handleLeave);

    return () => {
      frame.removeEventListener('pointermove', handleMove);
      frame.removeEventListener('pointerleave', handleLeave);
    };
  }, [enablePointer]);

  return (
    <figure
      ref={frameRef}
      data-portrait-root
      className={cn('relative mx-auto w-full max-w-[440px] lg:mx-0', className)}
      style={{ perspective: '1000px' }}
    >
      {/* Subtle cherry-red ambient halo behind portrait frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-full opacity-45"
        style={{
          background:
            'radial-gradient(circle at 70% 30%, rgba(210, 4, 45, 0.22) 0%, rgba(144, 0, 31, 0.06) 52%, transparent 74%)',
        }}
      />

      <div ref={tiltRef} style={{ transformStyle: 'preserve-3d' }}>
        <div
          data-portrait-frame
          className="cn-portrait-frame aspect-[4/5] w-full"
        >
          {/* Corner cherry-red architectural accents */}
          <span
            data-portrait-accent
            aria-hidden="true"
            className="pointer-events-none absolute top-3 left-3 z-30 h-5 w-5 border-t border-l border-[var(--color-cherry-red)]"
          />
          <span
            data-portrait-accent
            aria-hidden="true"
            className="pointer-events-none absolute right-3 bottom-3 z-30 h-5 w-5 border-r border-b border-[var(--color-cherry-red)]"
          />

          {showImage ? (
            <img
              data-portrait-media
              src={src}
              alt={alt}
              width={width}
              height={height}
              loading="lazy"
              decoding="async"
              onError={() => setHasError(true)}
              className="cn-portrait-media h-full w-full object-cover object-top"
            />
          ) : (
            <div
              data-portrait-media
              role="img"
              aria-label={alt}
              className="relative flex h-full w-full flex-col items-center justify-center bg-[var(--color-jet-black)] p-8 text-center"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-60"
                style={{
                  background:
                    'radial-gradient(circle at 50% 45%, rgba(210, 4, 45, 0.2) 0%, rgba(41, 41, 41, 0.14) 45%, transparent 74%)',
                }}
              />
              <Monogram size="lg" className="relative z-10 h-24 w-24 text-5xl" />
              <MonoLabel tone="muted" className="relative z-10 mt-5 text-[11px]">
                G. GOWTHAM // FULL STACK DEVELOPER
              </MonoLabel>
            </div>
          )}

          {/* Controlled Crimson Noir vignette & rim lighting overlay */}
          <div
            aria-hidden="true"
            className="cn-portrait-vignette pointer-events-none absolute inset-0 z-10"
          />

          {/* Masked curtain reveal layer (animated away by GSAP ScrollTrigger) */}
          <div
            data-portrait-curtain
            aria-hidden="true"
            className="cn-portrait-curtain pointer-events-none absolute inset-0 z-20"
          />

          {/* Subtle bottom editorial caption inside frame */}
          {caption && (
            <figcaption className="absolute right-4 bottom-4 left-4 z-30 flex items-center justify-between gap-2 border-t border-white/10 pt-2.5">
              <MonoLabel tone="primary" className="text-[10px] tracking-[0.12em]">
                {caption}
              </MonoLabel>
              <span
                className="h-1.5 w-1.5 rounded-full bg-[var(--color-cherry-red)]"
                aria-hidden="true"
              />
            </figcaption>
          )}
        </div>
      </div>
    </figure>
  );
}
