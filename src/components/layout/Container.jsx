import { cn } from '../../utils/cn';

/**
 * Responsive layout container enforcing Crimson Noir max-width and fluid gutters
 * across 320px mobile through 1920px+ widescreen viewports.
 */
export function Container({ as: Component = 'div', className, children, ...props }) {
  return (
    <Component
      className={cn(
        'mx-auto w-full max-w-[var(--container-max)] px-[var(--container-padding-x)]',
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
