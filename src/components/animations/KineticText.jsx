import { cn } from '../../utils/cn';

/**
 * Accessible character-masked kinetic heading.
 * Uses a single semantic <h1> with screen-reader text while decorative
 * split characters carry aria-hidden="true" so assistive tech reads it once.
 */
export function KineticText({
  text,
  accentLastChar = true,
  className,
  id,
}) {
  const characters = Array.from(text);

  return (
    <h1
      id={id}
      aria-label={text}
      className={cn(
        'cn-hero-title font-[var(--font-display)] font-bold text-[var(--color-primary-text)]',
        className
      )}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="inline-block">
        {characters.map((char, index) => {
          const isLast = accentLastChar && index === characters.length - 1;
          return (
            <span key={`${char}-${index}`} className="cn-char-mask">
              <span
                data-kinetic-char
                className={cn(
                  'cn-char-inner',
                  isLast && 'text-[var(--color-cherry-red)]'
                )}
              >
                {char === ' ' ? '\u00A0' : char}
              </span>
            </span>
          );
        })}
      </span>
    </h1>
  );
}
