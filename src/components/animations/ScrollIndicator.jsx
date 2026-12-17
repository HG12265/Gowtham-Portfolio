import { ArrowDown } from 'lucide-react';
import { cn } from '../../utils/cn';
import { MonoLabel } from '../common';

/**
 * Minimal scroll indicator button navigating smoothly to the next section.
 */
export function ScrollIndicator({ label, onClick, className }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'group inline-flex min-h-[44px] cursor-pointer items-center gap-3 rounded-[var(--radius-sm)] py-2 pr-3 text-left transition-colors',
        className
      )}
    >
      <span
        aria-hidden="true"
        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--color-muted-border)] bg-[var(--color-elevated-surface)] transition-colors group-hover:border-[var(--color-cherry-red)]"
      >
        <ArrowDown
          className="cn-scroll-nudge h-3.5 w-3.5 text-[var(--color-highlight-red)]"
          aria-hidden="true"
        />
      </span>
      <MonoLabel
        tone="muted"
        className="transition-colors group-hover:text-[var(--color-primary-text)]"
      >
        {label}
      </MonoLabel>
    </button>
  );
}
