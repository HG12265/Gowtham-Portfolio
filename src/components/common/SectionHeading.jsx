import { cn } from '../../utils/cn';
import { BodyText, Heading, MonoLabel } from './Typography';

/**
 * Editorial section header combining JetBrains Mono eyebrow index,
 * Space Grotesk heading, and optional Manrope summary copy.
 */
export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  titleId,
  className,
}) {
  return (
    <header className={cn('mb-8 md:mb-12', className)}>
      {(index || eyebrow) && (
        <div className="mb-3 flex flex-wrap items-center gap-2.5">
          {index && (
            <MonoLabel tone="accent" className="font-medium">
              [{index}]
            </MonoLabel>
          )}
          {eyebrow && <MonoLabel tone="muted">{eyebrow}</MonoLabel>}
        </div>
      )}

      <Heading id={titleId} as="h2" level="h2" className="max-w-3xl">
        {title}
      </Heading>

      {description && (
        <BodyText size="lead" className="mt-3 max-w-2xl">
          {description}
        </BodyText>
      )}
    </header>
  );
}
