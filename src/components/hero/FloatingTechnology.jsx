import { cn } from '../../utils/cn';
import { TechnologyIcon } from '../skills/TechnologyIcon';

/**
 * Lightweight decorative floating technology chip for DeveloperWorkspace.
 * Non-interactive and hidden from assistive tech so it adds zero extra focus stops.
 */
export function FloatingTechnology({
  name,
  icon,
  fallbackGlyph,
  floatVariant = 'a',
  className,
}) {
  const floatClass =
    floatVariant === 'b' ? 'cn-tech-float-b' : 'cn-tech-float-a';

  return (
    <div
      data-floating-tech
      aria-hidden="true"
      className={cn(
        'pointer-events-none select-none',
        className
      )}
    >
      <div
        className={cn(
          'flex items-center gap-2.5 rounded-[var(--radius-sm)] border border-[var(--color-muted-border)] bg-[var(--color-elevated-surface)]/95 px-3 py-2 shadow-[var(--shadow-surface)]',
          floatClass
        )}
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-[4px] border border-[var(--color-hairline)] bg-[var(--color-jet-black)]">
          <TechnologyIcon
            src={icon}
            alt=""
            fallbackGlyph={fallbackGlyph}
            size={16}
          />
        </span>
        <span className="font-[var(--font-mono)] text-[11px] font-medium tracking-[0.04em] text-[var(--color-primary-text)]">
          {name}
        </span>
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-cherry-red)]" />
      </div>
    </div>
  );
}
