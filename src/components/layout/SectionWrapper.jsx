import { cn } from '../../utils/cn';
import { Container } from './Container';

const SURFACE_CLASSES = {
  base: 'bg-transparent',
  secondary: 'bg-[var(--color-secondary-bg)] border-y border-[var(--color-hairline)]',
};

/**
 * Semantic section wrapper providing consistent vertical rhythm and container alignment.
 */
export function SectionWrapper({
  id,
  ariaLabelledBy,
  surface = 'base',
  containerClassName,
  className,
  children,
  ...props
}) {
  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledBy}
      className={cn(
        'relative py-[var(--section-padding-y)]',
        SURFACE_CLASSES[surface] || SURFACE_CLASSES.base,
        className
      )}
      {...props}
    >
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
