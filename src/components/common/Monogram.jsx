import { cn } from '../../utils/cn';

/**
 * Minimal G. brand monogram for Gowtham Portfolio.
 * Precision geometric square frame with Space Grotesk initial and Cherry Red period.
 */
export function Monogram({ size = 'md', className }) {
  const sizeClasses = {
    sm: 'h-9 w-9 text-base',
    md: 'h-11 w-11 text-xl',
    lg: 'h-14 w-14 text-2xl',
  };

  return (
    <div
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--color-muted-border)] bg-[var(--color-elevated-surface)] font-[var(--font-display)] font-bold tracking-[-0.04em] text-[var(--color-primary-text)] shadow-[var(--shadow-surface)]',
        sizeClasses[size] || sizeClasses.md,
        className
      )}
      aria-label="Gowtham Monogram"
    >
      <span>G</span>
      <span className="text-[var(--color-cherry-red)]">.</span>
    </div>
  );
}
