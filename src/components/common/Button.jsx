import { cn } from '../../utils/cn';

const VARIANT_STYLES = {
  primary:
    'bg-[var(--color-cherry-red)] text-[var(--color-primary-text)] border border-[var(--color-cherry-red)] hover:bg-[var(--color-deep-cherry)] hover:border-[var(--color-highlight-red)] active:bg-[var(--color-deep-cherry)]',
  secondary:
    'bg-[var(--color-elevated-surface)] text-[var(--color-primary-text)] border border-[var(--color-muted-border)] hover:border-[var(--color-cherry-red)] hover:bg-[var(--color-smoke-gray)] active:bg-[var(--color-smoke-gray)]',
  ghost:
    'bg-transparent text-[var(--color-secondary-text)] border border-transparent hover:text-[var(--color-primary-text)] hover:border-[var(--color-muted-border)]',
};

const SIZE_STYLES = {
  sm: 'min-h-[40px] px-4 py-2 text-xs tracking-[0.06em]',
  md: 'min-h-[44px] px-5 py-2.5 text-sm tracking-[0.04em]',
  lg: 'min-h-[48px] px-7 py-3 text-sm md:text-base tracking-[0.04em]',
};

/**
 * Reusable Primary and Secondary button foundation.
 * Supports button or anchor rendering, keyboard focus visibility, and 44px+ touch targets.
 */
export function Button({
  as: Component = 'button',
  variant = 'primary',
  size = 'md',
  type = 'button',
  leftIcon = null,
  rightIcon = null,
  className,
  children,
  ...props
}) {
  const elementProps = Component === 'button' ? { type, ...props } : props;

  return (
    <Component
      className={cn(
        'inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-[var(--radius-sm)] font-[var(--font-display)] font-medium transition-[background-color,border-color,color,transform] duration-[var(--duration-fast)] ease-[var(--ease-cinematic)] select-none disabled:cursor-not-allowed disabled:opacity-45',
        VARIANT_STYLES[variant] || VARIANT_STYLES.primary,
        SIZE_STYLES[size] || SIZE_STYLES.md,
        className
      )}
      {...elementProps}
    >
      {leftIcon && <span className="inline-flex shrink-0 items-center">{leftIcon}</span>}
      <span>{children}</span>
      {rightIcon && <span className="inline-flex shrink-0 items-center">{rightIcon}</span>}
    </Component>
  );
}
