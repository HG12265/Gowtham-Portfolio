import { ArrowLeftRight, GitCommitHorizontal } from 'lucide-react';
import { SKILLS_BY_ID } from '../../data/portfolioData';
import { cn } from '../../utils/cn';
import { BodyText, Heading, MonoLabel } from '../common';
import { TechnologyIcon } from './TechnologyIcon';

function ArchNodeButton({ skillId, selectedSkillId, onSelectSkill, compact = false }) {
  const skill = SKILLS_BY_ID[skillId];
  if (!skill) return null;
  const isSelected = selectedSkillId === skill.id;

  return (
    <button
      type="button"
      onClick={() => onSelectSkill?.(skill.id)}
      aria-pressed={isSelected}
      className={cn(
        'inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-[var(--radius-sm)] border transition-[border-color,background-color] duration-200',
        compact ? 'px-2.5 py-1.5 text-xs' : 'px-3 py-1.5 text-xs sm:text-sm',
        isSelected
          ? 'border-[var(--color-highlight-red)] bg-[var(--color-cherry-tint)] text-[var(--color-primary-text)]'
          : 'border-[var(--color-muted-border)] bg-[var(--color-jet-black)] text-[var(--color-primary-text)]/90 hover:border-[var(--color-cherry-border)]'
      )}
    >
      <TechnologyIcon
        src={skill.icon}
        alt=""
        fallbackGlyph={skill.fallbackGlyph}
        size={16}
      />
      <span className="font-[var(--font-display)] font-medium">{skill.name}</span>
    </button>
  );
}

function FlowConnector({ paused }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'flex items-center justify-center py-2 lg:px-2 lg:py-0',
        paused && 'cn-data-pulse-paused'
      )}
    >
      {/* Vertical connector on mobile/tablet, horizontal animated pulse on lg+ */}
      <div className="relative flex h-8 w-px items-center justify-center bg-[var(--color-muted-border)] lg:h-px lg:w-12">
        <span className="cn-data-pulse hidden h-1.5 w-3 rounded-full bg-[var(--color-highlight-red)] lg:block" />
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-cherry-red)] lg:hidden" />
      </div>
    </div>
  );
}

/**
 * Conceptual Full-Stack Architecture Visualization.
 * Clearly separates the runtime request-response pipeline
 * (Presentation <-> RESTful APIs <-> Alternative Backends <-> Persistence)
 * from the supporting Development & Deployment workflow.
 */
export function FullStackArchitecture({
  title,
  description,
  disclaimer,
  selectedSkillId,
  onSelectSkill,
  isMotionPaused = false,
  reducedMotion = false,
  inView = true,
  isPageVisible = true,
}) {
  const pausePulses =
    isMotionPaused || reducedMotion || !inView || !isPageVisible;

  return (
    <div
      data-arch-section
      className="rounded-[var(--radius-md)] border border-[var(--color-muted-border)] bg-[var(--color-jet-black)]/85 p-5 sm:p-7 lg:p-8"
    >
      {/* Header */}
      <div className="flex flex-col gap-3 border-b border-[var(--color-hairline)] pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <MonoLabel tone="accent" className="text-[11px] font-medium">
            CONCEPTUAL ARCHITECTURE // REQUEST-RESPONSE FLOW
          </MonoLabel>
          <Heading as="h3" level="h2" className="mt-1.5">
            {title}
          </Heading>
          <BodyText size="small" className="mt-2 max-w-2xl">
            {description}
          </BodyText>
        </div>

        <MonoLabel tone="muted" className="max-w-xs text-[10px] leading-relaxed">
          {disclaimer}
        </MonoLabel>
      </div>

      {/* Runtime Flow: Layer 01 -> API -> Layer 02 (Alt Backends) -> Layer 03 */}
      <div className="mt-7 flex flex-col items-stretch lg:flex-row lg:items-center lg:justify-between">
        {/* Layer 01 — Presentation */}
        <div
          data-arch-layer
          className="flex-1 rounded-[var(--radius-sm)] border border-[var(--color-muted-border)] bg-[var(--color-elevated-surface)] p-4"
        >
          <MonoLabel tone="accent" className="text-[10px]">
            LAYER 01 // PRESENTATION
          </MonoLabel>
          <p className="mt-1 font-[var(--font-display)] text-sm font-semibold text-[var(--color-primary-text)]">
            Client Interface
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {['react', 'nextjs', 'html', 'css'].map((id) => (
              <ArchNodeButton
                key={id}
                skillId={id}
                selectedSkillId={selectedSkillId}
                onSelectSkill={onSelectSkill}
                compact
              />
            ))}
          </div>
        </div>

        <FlowConnector paused={pausePulses} />

        {/* Communication Layer — RESTful APIs */}
        <div
          data-arch-layer
          className="flex flex-col items-start justify-center rounded-[var(--radius-sm)] border border-[var(--color-cherry-border)] bg-[var(--color-cherry-tint)] p-3.5 lg:w-44 lg:items-center lg:text-center"
        >
          <div className="flex items-center gap-1.5">
            <ArrowLeftRight
              className="h-3.5 w-3.5 text-[var(--color-highlight-red)]"
              aria-hidden="true"
            />
            <MonoLabel tone="accent" className="text-[10px]">
              COMMUNICATION
            </MonoLabel>
          </div>
          <div className="mt-2.5">
            <ArchNodeButton
              skillId="restful-apis"
              selectedSkillId={selectedSkillId}
              onSelectSkill={onSelectSkill}
              compact
            />
          </div>
        </div>

        <FlowConnector paused={pausePulses} />

        {/* Layer 02 — Application (Alternative Backends) */}
        <div
          data-arch-layer
          className="flex-1 rounded-[var(--radius-sm)] border border-[var(--color-muted-border)] bg-[var(--color-elevated-surface)] p-4"
        >
          <MonoLabel tone="accent" className="text-[10px]">
            LAYER 02 // APPLICATION
          </MonoLabel>
          <p className="mt-1 font-[var(--font-display)] text-sm font-semibold text-[var(--color-primary-text)]">
            Alternative Backend Stacks
          </p>

          <div className="mt-3 space-y-2.5">
            <div className="flex flex-wrap items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--color-hairline)] bg-[var(--color-secondary-bg)] p-2">
              <MonoLabel tone="muted" className="w-full text-[10px]">
                OPTION A // JS RUNTIME
              </MonoLabel>
              <ArchNodeButton
                skillId="nodejs"
                selectedSkillId={selectedSkillId}
                onSelectSkill={onSelectSkill}
                compact
              />
              <ArchNodeButton
                skillId="expressjs"
                selectedSkillId={selectedSkillId}
                onSelectSkill={onSelectSkill}
                compact
              />
            </div>

            <div className="flex items-center gap-2 px-1">
              <span className="h-px flex-1 bg-[var(--color-hairline)]" aria-hidden="true" />
              <MonoLabel tone="accent" className="text-[10px]">
                OR
              </MonoLabel>
              <span className="h-px flex-1 bg-[var(--color-hairline)]" aria-hidden="true" />
            </div>

            <div className="flex flex-wrap items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--color-hairline)] bg-[var(--color-secondary-bg)] p-2">
              <MonoLabel tone="muted" className="w-full text-[10px]">
                OPTION B // PYTHON API
              </MonoLabel>
              <ArchNodeButton
                skillId="python"
                selectedSkillId={selectedSkillId}
                onSelectSkill={onSelectSkill}
                compact
              />
              <ArchNodeButton
                skillId="fastapi"
                selectedSkillId={selectedSkillId}
                onSelectSkill={onSelectSkill}
                compact
              />
            </div>
          </div>
        </div>

        <FlowConnector paused={pausePulses} />

        {/* Layer 03 — Persistence */}
        <div
          data-arch-layer
          className="flex-1 rounded-[var(--radius-sm)] border border-[var(--color-muted-border)] bg-[var(--color-elevated-surface)] p-4"
        >
          <MonoLabel tone="accent" className="text-[10px]">
            LAYER 03 // PERSISTENCE
          </MonoLabel>
          <p className="mt-1 font-[var(--font-display)] text-sm font-semibold text-[var(--color-primary-text)]">
            Data Storage
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {['mysql', 'mongodb'].map((id) => (
              <ArchNodeButton
                key={id}
                skillId={id}
                selectedSkillId={selectedSkillId}
                onSelectSkill={onSelectSkill}
                compact
              />
            ))}
          </div>
        </div>
      </div>

      {/* Supporting Development & Deployment Workflow (Explicitly separated from runtime DB path) */}
      <div
        data-arch-support
        className="mt-6 rounded-[var(--radius-sm)] border border-dashed border-[var(--color-muted-border)] bg-[var(--color-secondary-bg)]/75 p-4"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <GitCommitHorizontal
              className="h-4 w-4 text-[var(--color-cherry-red)]"
              aria-hidden="true"
            />
            <MonoLabel tone="muted" className="text-[11px]">
              SUPPORTING DEVELOPMENT & DEPLOYMENT WORKFLOW (OUTSIDE RUNTIME REQUESTS)
            </MonoLabel>
          </div>

          <div className="flex flex-wrap gap-2">
            {['git', 'github', 'docker', 'cpanel'].map((id) => (
              <ArchNodeButton
                key={id}
                skillId={id}
                selectedSkillId={selectedSkillId}
                onSelectSkill={onSelectSkill}
                compact
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
