import { MonoLabel } from '../common';

/**
 * Lightweight Resume-Derived Highlights.
 * Screen readers and reduced-motion users receive final values immediately via sr-only,
 * while visual digits perform a restrained GSAP count-up when entering the viewport.
 */
export function ProfessionalHighlights({ items = [] }) {
  if (!items.length) {
    return null;
  }

  return (
    <div
      data-highlights-group
      className="mt-9 grid grid-cols-1 gap-5 border-y border-[var(--color-muted-border)] py-6 sm:grid-cols-3 sm:gap-6"
    >
      {items.map((item, idx) => (
        <div
          key={item.id}
          data-highlight-item
          className={
            idx > 0
              ? 'border-t border-[var(--color-hairline)] pt-4 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-6'
              : ''
          }
        >
          <div className="font-[var(--font-display)] text-3xl font-bold tracking-[-0.03em] text-[var(--color-primary-text)] sm:text-4xl">
            <span className="sr-only">{item.displayValue}</span>
            {typeof item.numericTarget === 'number' ? (
              <span
                aria-hidden="true"
                data-highlight-counter
                data-target={item.numericTarget}
                data-pad={item.padLength || 2}
              >
                {item.displayValue}
              </span>
            ) : (
              <span aria-hidden="true" className="text-[var(--color-highlight-red)]">
                {item.displayValue}
              </span>
            )}
          </div>

          <p className="mt-1.5 font-[var(--font-display)] text-sm font-medium text-[var(--color-primary-text)]">
            {item.label}
          </p>

          {item.note && (
            <MonoLabel tone="muted" className="mt-0.5 block text-[11px]">
              {item.note}
            </MonoLabel>
          )}
        </div>
      ))}
    </div>
  );
}
