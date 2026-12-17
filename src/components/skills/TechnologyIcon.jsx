import { useState } from 'react';
import { cn } from '../../utils/cn';

/**
 * Renders a local technology SVG icon with a clean typographic fallback badge
 * if the image path is missing or fails to load.
 */
export function TechnologyIcon({
  src,
  alt = '',
  fallbackGlyph = 'DEV',
  size = 24,
  className,
}) {
  const [failedSrc, setFailedSrc] = useState(null);
  const showFallback = !src || failedSrc === src;

  if (showFallback) {
    return (
      <span
        role={alt ? 'img' : undefined}
        aria-label={alt || undefined}
        aria-hidden={alt ? undefined : true}
        style={{ width: size, height: size }}
        className={cn(
          'inline-flex shrink-0 items-center justify-center rounded-[4px] border border-[var(--color-muted-border)] bg-[var(--color-secondary-bg)] font-[var(--font-mono)] text-[10px] font-semibold tracking-tight text-[var(--color-highlight-red)]',
          className
        )}
      >
        {fallbackGlyph}
      </span>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={size}
      height={size}
      loading="lazy"
      decoding="async"
      onError={() => setFailedSrc(src)}
      className={cn('shrink-0 object-contain select-none', className)}
      style={{ width: size, height: size }}
    />
  );
}
