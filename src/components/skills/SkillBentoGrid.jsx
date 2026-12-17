import { SkillCategoryCard } from './SkillCategoryCard';

/**
 * Asymmetric Bento Grid organizing all five verified skill categories.
 * Adapts smoothly to a full-width focused card when filtered by a single category.
 */
export function SkillBentoGrid({
  categories = [],
  skills = [],
  activeCategory = 'all',
  selectedSkillId,
  onSelectSkill,
}) {
  const visibleCategories =
    activeCategory === 'all'
      ? categories
      : categories.filter((category) => category.id === activeCategory);

  const isFiltered = activeCategory !== 'all';

  return (
    <div
      data-bento-grid
      className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-12"
    >
      {visibleCategories.map((category) => {
        const categorySkills = skills
          .filter((skill) => skill.category === category.id)
          .sort((a, b) => a.displayOrder - b.displayOrder);

        return (
          <SkillCategoryCard
            key={category.id}
            category={category}
            skills={categorySkills}
            selectedSkillId={selectedSkillId}
            onSelectSkill={onSelectSkill}
            className={isFiltered ? 'lg:col-span-12' : category.bentoClass}
          />
        );
      })}
    </div>
  );
}
