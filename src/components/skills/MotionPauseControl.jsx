import { Pause, Play } from 'lucide-react';
import { cn } from '../../utils/cn';
import { MonoLabel } from '../common';

/**
 * Accessible pause/resume toggle for continuous decorative orbital and marquee motion.
 */
export function MotionPauseControl({
  isPaused,
  reducedMotion,
  onToggle,
  className,
}) {
  if (reducedMotion) {
    return (
      <div
        className={cn(
          'inline-flex min-h-[40px] items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--color-muted-border)] bg-[var(--color-secondary-bg)] px-3 py-1.5',
          className
        )}
      >
        <span
          className="h-1.5 w-1.5 rounded-full bg-[var(--color-secondary-text)]"
          aria-hidden="true"
        />
        <MonoLabel tone="muted" className="text-[11px]">
          REDUCED MOTION ACTIVE
        </MonoLabel>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={isPaused}
      aria-label={isPaused ? 'Resume decorative motion' : 'Pause decorative motion'}
      className={cn(
        'inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-[var(--radius-sm)] border px-3.5 py-2 transition-colors duration-200',
        isPaused
          ? 'border-[var(--color-cherry-red)] bg-[var(--color-cherry-tint)] text-[var(--color-primary-text)]'
          : 'border-[var(--color-muted-border)] bg-[var(--color-elevated-surface)] text-[var(--color-secondary-text)] hover:border-[var(--color-cherry-red)] hover:text-[var(--color-primary-text)]',
        className
      )}
    >
      {isPaused ? (
        <Play className="h-3.5 w-3.5 text-[var(--color-highlight-red)]" aria-hidden="true" />
      ) : (
        <Pause className="h-3.5 w-3.5 text-[var(--color-cherry-red)]" aria-hidden="true" />
      )}
      <MonoLabel tone="primary" className="text-[11px]">
        {isPaused ? 'RESUME MOTION' : 'PAUSE MOTION'}
      </MonoLabel>
    </button>
  );
}
