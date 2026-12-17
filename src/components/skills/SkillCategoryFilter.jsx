import { cn } from '../../utils/cn';
import { MonoLabel } from '../common';

/**
 * Accessible Category Selector for the 5 verified skill categories + All.
 * Uses React state as single source of truth with aria-pressed buttons.
 */
export function SkillCategoryFilter({
  categories = [],
  skills = [],
  activeCategory = 'all',
  visibleCount,
  onSelectCategory,
}) {
  const totalCount = skills.length;

  const getCategoryCount = (categoryId) => {
    if (categoryId === 'all') return totalCount;
    return skills.filter((skill) => skill.category === categoryId).length;
  };

  const options = [
    { id: 'all', label: 'All', index: '00' },
    ...categories.map((cat) => ({
      id: cat.id,
      label: cat.filterLabel,
      index: cat.index,
    })),
  ];

  return (
    <div
      data-skills-filter
      className="flex flex-col gap-4 border-y border-[var(--color-hairline)] py-5 lg:flex-row lg:items-center lg:justify-between"
    >
      <div
        role="group"
        aria-label="Filter technologies by category"
        className="flex flex-wrap items-center gap-2.5"
      >
        {options.map((option) => {
          const isActive = activeCategory === option.id;
          const count = getCategoryCount(option.id);
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => onSelectCategory(option.id)}
              aria-pressed={isActive}
              className={cn(
                'inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-[var(--radius-sm)] border px-3.5 py-2 font-[var(--font-mono)] text-xs tracking-[0.06em] uppercase transition-[border-color,background-color,color] duration-200',
                isActive
                  ? 'border-[var(--color-cherry-red)] bg-[var(--color-cherry-tint)] text-[var(--color-primary-text)] shadow-[var(--shadow-cherry-focus)]'
                  : 'border-[var(--color-muted-border)] bg-[var(--color-elevated-surface)] text-[var(--color-secondary-text)] hover:border-[var(--color-cherry-border)] hover:text-[var(--color-primary-text)]'
              )}
            >
              <span
                className={cn(
                  'h-1.5 w-1.5 rounded-full transition-colors',
                  isActive
                    ? 'bg-[var(--color-highlight-red)]'
                    : 'bg-[var(--color-muted-border)]'
                )}
                aria-hidden="true"
              />
              <span>{option.label}</span>
              <span
                className={cn(
                  'text-[11px]',
                  isActive
                    ? 'text-[var(--color-highlight-red)]'
                    : 'text-[var(--color-secondary-text)]/70'
                )}
              >
                ({count})
              </span>
            </button>
          );
        })}
      </div>

      <MonoLabel tone="muted" className="text-[11px]">
        SHOWING {String(visibleCount ?? totalCount).padStart(2, '0')} OF{' '}
        {String(totalCount).padStart(2, '0')} CAPABILITIES
      </MonoLabel>
    </div>
  );
}
