import { useRef } from 'react';
import { ArrowUpRight, FolderGit2, Layers } from 'lucide-react';
import { gsap, useGSAP } from '../../config/animation';
import { CATEGORIES_BY_ID, PROJECTS_BY_ID } from '../../data/portfolioData';
import { useMotion } from '../../hooks/useMotion';
import { BodyText, Heading, MonoLabel } from '../common';
import { TechnologyIcon } from './TechnologyIcon';

/**
 * Integrated Technology Detail Panel.
 * Displays verified skill role, category, optional architectural note,
 * resume-verified project associations (when present), and official docs link.
 */
export function TechnologyDetailPanel({ skill, heading = 'TECHNOLOGY PROFILE' }) {
  const panelRef = useRef(null);
  const { reducedMotion } = useMotion();

  useGSAP(
    () => {
      if (!panelRef.current) return;
      if (reducedMotion) {
        gsap.set(panelRef.current, { opacity: 1, y: 0 });
        return;
      }
      gsap.fromTo(
        panelRef.current,
        { opacity: 0.35, y: 8 },
        {
          opacity: 1,
          y: 0,
          duration: 0.32,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );
    },
    { scope: panelRef, dependencies: [skill?.id, reducedMotion] }
  );

  if (!skill) {
    return null;
  }

  const category = CATEGORIES_BY_ID[skill.category];
  const relatedProjects = (skill.relatedProjectIds || [])
    .map((id) => PROJECTS_BY_ID[id])
    .filter(Boolean);

  return (
    <aside
      aria-live="polite"
      aria-label="Selected technology profile"
      className="flex min-h-[340px] flex-col justify-between rounded-[var(--radius-md)] border border-[var(--color-muted-border)] bg-[var(--color-elevated-surface)] p-6 shadow-[var(--shadow-elevated)] sm:p-7"
    >
      <div ref={panelRef}>
        {/* Panel Eyebrow */}
        <div className="flex items-center justify-between gap-3 border-b border-[var(--color-hairline)] pb-4">
          <MonoLabel tone="accent" className="font-medium">
            {heading}
          </MonoLabel>
          {category && (
            <MonoLabel tone="muted" className="text-[11px]">
              {category.index} // {category.filterLabel}
            </MonoLabel>
          )}
        </div>

        {/* Technology Identity */}
        <div className="mt-6 flex items-center gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--color-cherry-border)] bg-[var(--color-jet-black)]">
            <TechnologyIcon
              src={skill.icon}
              alt={skill.iconAlt}
              fallbackGlyph={skill.fallbackGlyph}
              size={30}
            />
          </div>

          <div>
            <Heading as="h3" level="h3">
              {skill.name}
            </Heading>
            <MonoLabel tone="muted" className="mt-1 block text-[11px]">
              {category ? category.title : skill.category}
            </MonoLabel>
          </div>
        </div>

        {skill.isArchitecturalCapability && (
          <div className="mt-4 inline-flex items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--color-cherry-border)] bg-[var(--color-cherry-tint)] px-3 py-1">
            <Layers className="h-3.5 w-3.5 text-[var(--color-highlight-red)]" aria-hidden="true" />
            <MonoLabel tone="accent" className="text-[10px]">
              ARCHITECTURAL CAPABILITY
            </MonoLabel>
          </div>
        )}

        {/* Concise Description */}
        <BodyText className="mt-5 text-[15px] leading-relaxed text-[var(--color-primary-text)]/90">
          {skill.shortDescription}
        </BodyText>

        {/* Related Projects (Omitted when none exist) */}
        {relatedProjects.length > 0 && (
          <div className="mt-6 border-t border-[var(--color-hairline)] pt-5">
            <div className="mb-3 flex items-center gap-2">
              <FolderGit2
                className="h-3.5 w-3.5 text-[var(--color-cherry-red)]"
                aria-hidden="true"
              />
              <MonoLabel tone="muted" className="text-[11px]">
                Related Projects
              </MonoLabel>
            </div>
            <ul className="space-y-2">
              {relatedProjects.map((project) => (
                <li
                  key={project.id}
                  className="flex items-start gap-2.5 text-sm text-[var(--color-secondary-text)]"
                >
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-cherry-red)]"
                    aria-hidden="true"
                  />
                  <span>{project.title}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Footer Category & Optional Official Documentation */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-hairline)] pt-4">
        <MonoLabel tone="muted" className="text-[10px]">
          {skill.isArchitecturalCapability
            ? 'Architectural Capability'
            : category?.title || 'Technical Skill'}
        </MonoLabel>

        {skill.officialDocumentationUrl && (
          <a
            href={skill.officialDocumentationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[36px] items-center gap-1.5 font-[var(--font-mono)] text-xs tracking-[0.06em] text-[var(--color-highlight-red)] uppercase transition-colors hover:text-[var(--color-primary-text)]"
          >
            <span>Docs</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        )}
      </div>
    </aside>
  );
}
