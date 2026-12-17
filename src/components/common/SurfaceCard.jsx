import { cn } from '../../utils/cn';

const CARD_VARIANTS = {
  default:
    'bg-[var(--color-elevated-surface)] border-[var(--color-muted-border)] shadow-[var(--shadow-surface)]',
  secondary:
    'bg-[var(--color-secondary-bg)] border-[var(--color-muted-border)] shadow-[var(--shadow-surface)]',
  interactive:
    'bg-[var(--color-elevated-surface)] border-[var(--color-muted-border)] shadow-[var(--shadow-surface)] transition-[border-color,background-color,box-shadow] duration-[var(--duration-base)] ease-[var(--ease-cinematic)] hover:border-[var(--color-cherry-border)] hover:shadow-[var(--shadow-elevated)] focus-within:border-[var(--color-cherry-red)]',
  accent:
    'bg-[var(--color-elevated-surface)] border-[var(--color-cherry-border)] shadow-[var(--shadow-cherry-focus)]',
};

/**
 * Reusable SurfaceCard primitive for editorial blocks, diagnostics, and future Bento layouts.
 */
export function SurfaceCard({
  as: Component = 'div',
  variant = 'default',
  padding = 'md',
  className,
  children,
  ...props
}) {
  const paddingClasses = {
    none: '',
    sm: 'p-4 md:p-5',
    md: 'p-[var(--card-padding)]',
    lg: 'p-6 md:p-8',
  };

  return (
    <Component
      className={cn(
        'rounded-[var(--radius-md)] border',
        CARD_VARIANTS[variant] || CARD_VARIANTS.default,
        paddingClasses[padding] ?? paddingClasses.md,
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
