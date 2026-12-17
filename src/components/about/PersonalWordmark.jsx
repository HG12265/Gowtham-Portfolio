import { cn } from '../../utils/cn';
import { MonoLabel } from '../common';

/**
 * Refined Decorative Typographic Wordmark.
 * Styled purely as an editorial brand mark (not a handwritten/legal signature).
 */
export function PersonalWordmark({
  primary = 'Gowtham',
  caption = 'SALEM · TAMIL NADU · INDIA',
  className,
}) {
  return (
    <div
      data-wordmark-wrap
      className={cn(
        'inline-flex flex-col items-start overflow-hidden pt-2',
        className
      )}
    >
      <div className="overflow-hidden">
        <div
          data-wordmark-reveal
          className="flex items-baseline gap-2.5 font-[var(--font-display)] text-2xl font-light tracking-[-0.03em] text-[var(--color-primary-text)] sm:text-3xl"
        >
          <span>{primary}</span>
          <span className="font-bold text-[var(--color-cherry-red)]">G.</span>
        </div>
      </div>

      <div className="mt-2 flex items-center gap-2.5">
        <span
          data-wordmark-line
          className="h-px w-10 bg-[var(--color-cherry-red)]"
          aria-hidden="true"
        />
        {caption && (
          <MonoLabel tone="muted" className="text-[10px] tracking-[0.14em]">
            {caption}
          </MonoLabel>
        )}
      </div>
    </div>
  );
}
