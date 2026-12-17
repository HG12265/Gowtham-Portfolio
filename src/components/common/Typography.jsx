import { cn } from '../../utils/cn';

export function DisplayText({ as: Component = 'h1', className, children, ...props }) {
  return (
    <Component
      className={cn(
        'font-[var(--font-display)] text-[length:var(--text-hero)] leading-[var(--leading-display)] font-bold tracking-[var(--tracking-display)] text-[var(--color-primary-text)]',
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}

export function Heading({
  as: Component = 'h2',
  level = 'h2',
  className,
  children,
  ...props
}) {
  const levelMap = {
    h1: 'text-[length:var(--text-h1)] leading-[1.04] tracking-[var(--tracking-display)]',
    h2: 'text-[length:var(--text-h2)] leading-[var(--leading-heading)] tracking-[var(--tracking-heading)]',
    h3: 'text-[length:var(--text-h3)] leading-[1.2] tracking-[var(--tracking-heading)]',
  };

  return (
    <Component
      className={cn(
        'font-[var(--font-display)] font-semibold text-[var(--color-primary-text)]',
        levelMap[level] || levelMap.h2,
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}

export function BodyText({
  as: Component = 'p',
  tone = 'secondary',
  size = 'body',
  className,
  children,
  ...props
}) {
  const toneClasses = {
    primary: 'text-[var(--color-primary-text)]',
    secondary: 'text-[var(--color-secondary-text)]',
  };

  const sizeClasses = {
    lead: 'text-[length:var(--text-lead)] leading-[1.55]',
    body: 'text-[length:var(--text-body)] leading-[var(--leading-body)]',
    small: 'text-[length:var(--text-small)] leading-[1.55]',
  };

  return (
    <Component
      className={cn(
        'font-[var(--font-sans)]',
        toneClasses[tone] || toneClasses.secondary,
        sizeClasses[size] || sizeClasses.body,
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}

export function MonoLabel({
  as: Component = 'span',
  tone = 'muted',
  className,
  children,
  ...props
}) {
  const toneClasses = {
    muted: 'text-[var(--color-secondary-text)]',
    primary: 'text-[var(--color-primary-text)]',
    accent: 'text-[var(--color-highlight-red)]',
  };

  return (
    <Component
      className={cn(
        'font-[var(--font-mono)] text-[length:var(--text-mono)] tracking-[var(--tracking-mono)] uppercase',
        toneClasses[tone] || toneClasses.muted,
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
