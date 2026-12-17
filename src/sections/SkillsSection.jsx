import { useMemo, useRef, useState } from 'react';
import { PORTFOLIO_DATA, SKILLS_BY_ID } from '../data/portfolioData';
import { useInViewport } from '../hooks/useInViewport';
import { useMotion } from '../hooks/useMotion';
import { usePageVisibility } from '../hooks/usePageVisibility';
import { useSkillsAnimation } from '../hooks/useSkillsAnimation';
import { BodyText, MonoLabel } from '../components/common';
import { Container } from '../components/layout';
import {
  FullStackArchitecture,
  MotionPauseControl,
  SkillBentoGrid,
  SkillCategoryFilter,
  TechnologyDetailPanel,
  TechnologyMarquee,
  TechnologyOrbit,
} from '../components/skills';

/**
 * Phase 04 — Interactive Skills & Technologies Section ("THE TECHNOLOGY ARSENAL").
 * Unifies the interactive technology orbit, live detail profile, category filter,
 * asymmetric Bento Grid, conceptual full-stack architecture, and seamless marquee.
 */
export function SkillsSection() {
  const skillsRef = useRef(null);
  const { reducedMotion } = useMotion();
  const inView = useInViewport(skillsRef);
  const isPageVisible = usePageVisibility();

  const { skillsSection, skillCategories, skillsList } = PORTFOLIO_DATA;

  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedSkillId, setSelectedSkillId] = useState(
    () => skillsList[0]?.id || 'python'
  );
  const [isMotionPaused, setIsMotionPaused] = useState(false);

  useSkillsAnimation({ skillsRef, reducedMotion });

  const visibleSkills = useMemo(() => {
    if (activeCategory === 'all') return skillsList;
    return skillsList.filter((skill) => skill.category === activeCategory);
  }, [activeCategory, skillsList]);

  const selectedSkill = useMemo(
    () => SKILLS_BY_ID[selectedSkillId] || skillsList[0],
    [selectedSkillId, skillsList]
  );

  const handleSelectCategory = (categoryId) => {
    setActiveCategory(categoryId);
    if (categoryId !== 'all') {
      const current = SKILLS_BY_ID[selectedSkillId];
      if (!current || current.category !== categoryId) {
        const firstInCategory = skillsList.find(
          (skill) => skill.category === categoryId
        );
        if (firstInCategory) {
          setSelectedSkillId(firstInCategory.id);
        }
      }
    }
  };

  const handleSelectSkill = (skillId) => {
    if (SKILLS_BY_ID[skillId]) {
      setSelectedSkillId(skillId);
    }
  };

  const renderHeadingWithPeriod = (text) => {
    if (!text.endsWith('.')) return text;
    return (
      <>
        {text.slice(0, -1)}
        <span className="text-[var(--color-cherry-red)]">.</span>
      </>
    );
  };

  return (
    <section
      id="skills"
      ref={skillsRef}
      aria-labelledby="skills-heading"
      className="cn-skills-section relative z-10 border-t border-[var(--color-hairline)] bg-[var(--color-jet-black)] py-20 sm:py-28 lg:py-32"
    >
      {/* Restrained Crimson Noir ambient wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-[-10%] h-[30rem] w-[30rem] rounded-full opacity-25"
        style={{
          background:
            'radial-gradient(circle at center, rgba(210, 4, 45, 0.2) 0%, rgba(144, 0, 31, 0.06) 45%, transparent 72%)',
        }}
      />

      <Container className="relative z-10">
        {/* Top Architectural Hairline */}
        <div
          data-skills-line
          aria-hidden="true"
          className="mb-10 h-px w-full bg-gradient-to-r from-[var(--color-cherry-red)] via-[var(--color-muted-border)] to-transparent"
        />

        {/* Chapter Header */}
        <header className="mb-10 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div
              data-skills-eyebrow
              className="mb-3.5 flex flex-wrap items-center gap-3"
            >
              <MonoLabel tone="accent" className="font-medium">
                {skillsSection.sectionIndex}
              </MonoLabel>
              <span
                className="h-px w-8 bg-[var(--color-muted-border)]"
                aria-hidden="true"
              />
              <MonoLabel tone="muted">{skillsSection.secondaryLabel}</MonoLabel>
            </div>

            <h2
              id="skills-heading"
              className="cn-skills-heading-mask font-[var(--font-display)] text-[length:var(--text-h1)] leading-[1.02] font-bold tracking-[var(--tracking-display)] text-[var(--color-primary-text)]"
            >
              <span data-skills-heading-line className="cn-skills-heading-line">
                {renderHeadingWithPeriod(skillsSection.heading)}
              </span>
            </h2>

            <p
              data-skills-intro
              className="mt-4 font-[var(--font-display)] text-lg font-medium text-[var(--color-primary-text)]/90 sm:text-xl"
            >
              {skillsSection.tagline}
            </p>
            <BodyText data-skills-intro size="lead" className="mt-2.5 max-w-2xl">
              {skillsSection.description}
            </BodyText>
          </div>

          <div
            data-skills-intro
            className="flex flex-wrap items-center gap-3 lg:col-span-4 lg:justify-end"
          >
            <MotionPauseControl
              isPaused={isMotionPaused}
              reducedMotion={reducedMotion}
              onToggle={() => setIsMotionPaused((prev) => !prev)}
            />
          </div>
        </header>

        {/* Interactive Category Controls */}
        <SkillCategoryFilter
          categories={skillCategories}
          skills={skillsList}
          activeCategory={activeCategory}
          visibleCount={visibleSkills.length}
          onSelectCategory={handleSelectCategory}
        />

        {/* Orbit Centerpiece + Integrated Technology Profile Panel */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <TechnologyOrbit
              skills={skillsList}
              coreLabel={skillsSection.orbitCoreLabel}
              activeCategory={activeCategory}
              selectedSkillId={selectedSkill?.id}
              onSelectSkill={handleSelectSkill}
              isMotionPaused={isMotionPaused}
              reducedMotion={reducedMotion}
              inView={inView}
              isPageVisible={isPageVisible}
            />
          </div>

          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <TechnologyDetailPanel
              skill={selectedSkill}
              heading={skillsSection.detailHeading}
            />
          </div>
        </div>

        {/* Asymmetric 5-Category Bento Grid */}
        <div className="mt-10 sm:mt-12">
          <SkillBentoGrid
            categories={skillCategories}
            skills={skillsList}
            activeCategory={activeCategory}
            selectedSkillId={selectedSkill?.id}
            onSelectSkill={handleSelectSkill}
          />
        </div>

        {/* Conceptual Full-Stack Architecture Visualization */}
        <div className="mt-12 sm:mt-14">
          <FullStackArchitecture
            title={skillsSection.architecture.heading}
            description={skillsSection.architecture.description}
            disclaimer={skillsSection.architecture.disclaimer}
            selectedSkillId={selectedSkill?.id}
            onSelectSkill={handleSelectSkill}
            isMotionPaused={isMotionPaused}
            reducedMotion={reducedMotion}
            inView={inView}
            isPageVisible={isPageVisible}
          />
        </div>

        {/* Complete 15-Technology Marquee Strip */}
        <div className="mt-10 sm:mt-12">
          <TechnologyMarquee
            skills={skillsList}
            selectedSkillId={selectedSkill?.id}
            onSelectSkill={handleSelectSkill}
            isMotionPaused={isMotionPaused}
            reducedMotion={reducedMotion}
            inView={inView}
            isPageVisible={isPageVisible}
          />
        </div>
      </Container>
    </section>
  );
}
