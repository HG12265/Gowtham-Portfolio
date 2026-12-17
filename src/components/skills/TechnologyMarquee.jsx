import { useState } from 'react';
import { cn } from '../../utils/cn';
import { MonoLabel } from '../common';
import { TechnologyIcon } from './TechnologyIcon';

/**
 * Seamless Editorial Technology Marquee displaying all 15 verified capabilities.
 * Suspends motion when paused, hovered, focused, offscreen, hidden tab, or reduced-motion.
 * Duplicate visual strip is hidden from screen readers and keyboard focus.
 */
export function TechnologyMarquee({
  skills = [],
  selectedSkillId,
  onSelectSkill,
  isMotionPaused = false,
  reducedMotion = false,
  inView = true,
  isPageVisible = true,
}) {
  const [isHovered, setIsHovered] = useState(false);
  const [isFocusWithin, setIsFocusWithin] = useState(false);

  const shouldPause =
    isMotionPaused ||
    isHovered ||
    isFocusWithin ||
    reducedMotion ||
    !inView ||
    !isPageVisible;

  if (!skills.length) return null;

  // Under reduced motion, render a clean static wrapped strip with no auto-scroll.
  if (reducedMotion) {
    return (
      <div
        data-skills-marquee
        className="rounded-[var(--radius-md)] border border-[var(--color-muted-border)] bg-[var(--color-jet-black)]/80 p-4 sm:p-5"
      >
        <MonoLabel tone="muted" className="mb-3 block text-[10px]">
          COMPLETE ARSENAL INDEX ({skills.length})
        </MonoLabel>
        <div className="flex flex-wrap gap-2.5">
          {skills.map((skill) => (
            <button
              key={skill.id}
              type="button"
              onClick={() => onSelectSkill?.(skill.id)}
              aria-pressed={selectedSkillId === skill.id}
              className={cn(
                'inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-[var(--radius-sm)] border px-3 py-1.5 text-xs transition-colors',
                selectedSkillId === skill.id
                  ? 'border-[var(--color-highlight-red)] bg-[var(--color-cherry-tint)] text-[var(--color-primary-text)]'
                  : 'border-[var(--color-muted-border)] bg-[var(--color-elevated-surface)] text-[var(--color-secondary-text)] hover:text-[var(--color-primary-text)]'
              )}
            >
              <TechnologyIcon
                src={skill.icon}
                alt=""
                fallbackGlyph={skill.fallbackGlyph}
                size={16}
              />
              <span className="font-[var(--font-mono)] uppercase">{skill.name}</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      data-skills-marquee
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsFocusWithin(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsFocusWithin(false);
        }
      }}
      className={cn(
        'relative overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-muted-border)] bg-[var(--color-jet-black)]/90 py-3.5',
        shouldPause && 'cn-marquee-paused'
      )}
    >
      {/* Subtle cherry-red edge fade overlays */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[var(--color-jet-black)] to-transparent sm:w-16"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[var(--color-jet-black)] to-transparent sm:w-16"
      />

      <div className="cn-marquee-track items-center">
        {/* Track A: Keyboard focusable & screen-reader accessible */}
        <ul aria-label="All verified technologies" className="flex items-center">
          {skills.map((skill) => {
            const isSelected = selectedSkillId === skill.id;
            return (
              <li key={skill.id} className="flex items-center">
                <button
                  type="button"
                  onClick={() => onSelectSkill?.(skill.id)}
                  aria-pressed={isSelected}
                  className={cn(
                    'mx-2 inline-flex min-h-[40px] cursor-pointer items-center gap-2.5 rounded-[var(--radius-sm)] border px-3.5 py-1.5 transition-colors',
                    isSelected
                      ? 'border-[var(--color-highlight-red)] bg-[var(--color-cherry-tint)] text-[var(--color-primary-text)]'
                      : 'border-[var(--color-hairline)] bg-[var(--color-elevated-surface)]/85 text-[var(--color-secondary-text)] hover:border-[var(--color-cherry-border)] hover:text-[var(--color-primary-text)]'
                  )}
                >
                  <TechnologyIcon
                    src={skill.icon}
                    alt=""
                    fallbackGlyph={skill.fallbackGlyph}
                    size={16}
                  />
                  <span className="font-[var(--font-mono)] text-xs tracking-[0.06em] whitespace-nowrap uppercase">
                    {skill.name}
                  </span>
                </button>
                <span
                  aria-hidden="true"
                  className="mx-1.5 h-1 w-1 rounded-full bg-[var(--color-cherry-red)]/80"
                />
              </li>
            );
          })}
        </ul>

        {/* Track B: Visual loop clone hidden from screen readers & keyboard focus */}
        <div aria-hidden="true" className="flex items-center">
          {skills.map((skill) => (
            <div key={`clone-${skill.id}`} className="flex items-center">
              <div className="mx-2 inline-flex min-h-[40px] items-center gap-2.5 rounded-[var(--radius-sm)] border border-[var(--color-hairline)] bg-[var(--color-elevated-surface)]/85 px-3.5 py-1.5 text-[var(--color-secondary-text)]">
                <TechnologyIcon
                  src={skill.icon}
                  alt=""
                  fallbackGlyph={skill.fallbackGlyph}
                  size={16}
                />
                <span className="font-[var(--font-mono)] text-xs tracking-[0.06em] whitespace-nowrap uppercase">
                  {skill.name}
                </span>
              </div>
              <span className="mx-1.5 h-1 w-1 rounded-full bg-[var(--color-cherry-red)]/80" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
