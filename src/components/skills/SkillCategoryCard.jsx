import { useRef } from 'react';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { useMotion } from '../../hooks/useMotion';
import { cn } from '../../utils/cn';
import { BodyText, Heading, MonoLabel } from '../common';
import { TechnologyIcon } from './TechnologyIcon';

/**
 * Asymmetric Bento Category Card.
 * Renders a technical category with restrained fine-pointer illumination,
 * interactive technology buttons, and clear visual emphasis without layout shift.
 */
export function SkillCategoryCard({
  category,
  skills = [],
  selectedSkillId,
  onSelectSkill,
  className,
}) {
  const cardRef = useRef(null);
  const { reducedMotion } = useMotion();
  const hasFinePointer = useMediaQuery('(hover: hover) and (pointer: fine)');
  const enableGlow = hasFinePointer && !reducedMotion;

  const handlePointerMove = (event) => {
    if (!enableGlow || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const mx = ((event.clientX - rect.left) / rect.width) * 100;
    const my = ((event.clientY - rect.top) / rect.height) * 100;
    cardRef.current.style.setProperty('--card-mx', `${mx.toFixed(1)}%`);
    cardRef.current.style.setProperty('--card-my', `${my.toFixed(1)}%`);
    cardRef.current.style.setProperty('--card-glow-active', '1');
  };

  const handlePointerLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.setProperty('--card-glow-active', '0');
  };

  return (
    <article
      ref={cardRef}
      data-bento-card
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn(
        'cn-bento-card flex flex-col justify-between rounded-[var(--radius-md)] p-5 sm:p-6 lg:p-7',
        className
      )}
    >
      <div>
        {/* Category Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <MonoLabel tone="accent" className="text-[11px] font-medium">
              CAT // {category.index}
            </MonoLabel>
            <Heading as="h3" level="h3" className="mt-1">
              {category.title}
            </Heading>
          </div>

          <span className="rounded-[var(--radius-pill)] border border-[var(--color-muted-border)] bg-[var(--color-secondary-bg)] px-3 py-1 font-[var(--font-mono)] text-[11px] text-[var(--color-secondary-text)]">
            {String(skills.length).padStart(2, '0')}{' '}
            {skills.length === 1 ? 'SKILL' : 'SKILLS'}
          </span>
        </div>

        <BodyText size="small" className="mt-2.5 max-w-xl">
          {category.description}
        </BodyText>
      </div>

      {/* Interactive Technology Buttons */}
      <ul
        aria-label={`${category.title} technologies`}
        className="mt-6 flex flex-wrap gap-2.5"
      >
        {skills.map((skill) => {
          const isSelected = selectedSkillId === skill.id;
          return (
            <li key={skill.id}>
              <button
                type="button"
                onClick={() => onSelectSkill(skill.id)}
                aria-pressed={isSelected}
                className={cn(
                  'group inline-flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-[var(--radius-sm)] border px-3.5 py-2 text-left transition-[border-color,background-color,transform] duration-200',
                  isSelected
                    ? 'border-[var(--color-highlight-red)] bg-[var(--color-cherry-tint)] text-[var(--color-primary-text)] shadow-[var(--shadow-cherry-focus)]'
                    : 'border-[var(--color-muted-border)] bg-[var(--color-secondary-bg)] text-[var(--color-primary-text)]/90 hover:border-[var(--color-cherry-border)] hover:bg-[var(--color-smoke-gray)]/70'
                )}
              >
                <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                  <TechnologyIcon
                    src={skill.icon}
                    alt=""
                    fallbackGlyph={skill.fallbackGlyph}
                    size={20}
                  />
                </span>
                <span className="font-[var(--font-display)] text-sm font-medium">
                  {skill.name}
                </span>
                {skill.isArchitecturalCapability && (
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[var(--color-cherry-red)]"
                    title="Architectural capability"
                    aria-hidden="true"
                  />
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </article>
  );
}
