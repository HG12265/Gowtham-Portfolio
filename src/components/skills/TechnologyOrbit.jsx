import { Code2 } from 'lucide-react';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { useOrbitInteraction } from '../../hooks/useOrbitInteraction';
import { cn } from '../../utils/cn';
import { MonoLabel } from '../common';
import { TechnologyIcon } from './TechnologyIcon';

/**
 * Compute evenly spaced orbital node coordinates in percentage around center (50%, 50%).
 */
function buildOrbitNodes(skills, ringRadiusPercent, angleOffsetDeg = 0) {
  const count = skills.length || 1;
  return skills.map((skill, index) => {
    const angleDeg = angleOffsetDeg + (360 / count) * index;
    const angleRad = (angleDeg * Math.PI) / 180;
    const x = 50 + ringRadiusPercent * Math.cos(angleRad);
    const y = 50 + ringRadiusPercent * Math.sin(angleRad);
    return { skill, x, y };
  });
}

/**
 * Architectural Crimson Noir Technology Orbit.
 * Keeps technology icons upright via synchronized counter-rotation,
 * highlights category/selected connections, pauses cleanly on interaction/offscreen,
 * and adapts node count cleanly for mobile viewports.
 */
export function TechnologyOrbit({
  skills = [],
  coreLabel = 'TECH CORE',
  activeCategory = 'all',
  selectedSkillId,
  onSelectSkill,
  isMotionPaused = false,
  reducedMotion = false,
  inView = true,
  isPageVisible = true,
}) {
  const isCompact = useMediaQuery('(max-width: 639px)');
  const {
    hoveredSkillId,
    isInteracting,
    handleNodeEnter,
    handleNodeLeave,
    handleNodeSelect,
  } = useOrbitInteraction({ onSelectSkill });

  const orbitSkills = skills.filter((skill) => skill.orbitFeatured);

  // On compact mobile screens, keep 6 primary nodes so labels never collide.
  const ring1Skills = orbitSkills.filter((s) => s.orbitRing === 1).slice(0, isCompact ? 3 : 4);
  const ring2Skills = orbitSkills.filter((s) => s.orbitRing === 2).slice(0, isCompact ? 3 : 4);

  const ring1Nodes = buildOrbitNodes(ring1Skills, 27, -35);
  const ring2Nodes = buildOrbitNodes(ring2Skills, 43, 18);

  const pauseAnimation =
    isMotionPaused || isInteracting || reducedMotion || !inView || !isPageVisible;

  const focusedId = hoveredSkillId || selectedSkillId;

  const isSkillEmphasized = (skill) => {
    if (activeCategory !== 'all' && skill.category !== activeCategory) {
      return false;
    }
    if (hoveredSkillId) {
      return hoveredSkillId === skill.id;
    }
    return true;
  };

  const renderRing = (nodes, ringClass, counterClass, radiusSvg) => (
    <div
      className={cn(
        'pointer-events-none absolute inset-0',
        ringClass
      )}
    >
      {/* Radial SVG connection lines synchronized inside the rotating plane */}
      <svg
        viewBox="0 0 100 100"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <circle
          cx="50"
          cy="50"
          r={radiusSvg}
          fill="none"
          stroke="rgba(255, 255, 255, 0.08)"
          strokeWidth="0.28"
          strokeDasharray="1.4 1.6"
        />
        {nodes.map(({ skill, x, y }) => {
          const isSelected = focusedId === skill.id;
          const matchesCategory =
            activeCategory === 'all' || skill.category === activeCategory;
          return (
            <line
              key={`spoke-${skill.id}`}
              x1="50"
              y1="50"
              x2={x}
              y2={y}
              stroke={
                isSelected
                  ? '#FF3658'
                  : matchesCategory
                    ? 'rgba(210, 4, 45, 0.38)'
                    : 'rgba(255, 255, 255, 0.05)'
              }
              strokeWidth={isSelected ? '0.48' : '0.26'}
              className="transition-colors duration-300"
            />
          );
        })}
      </svg>

      {nodes.map(({ skill, x, y }) => {
        const isSelected = selectedSkillId === skill.id;
        const isHovered = hoveredSkillId === skill.id;
        const emphasized = isSkillEmphasized(skill);

        return (
          <div
            key={skill.id}
            style={{ left: `${x}%`, top: `${y}%` }}
            className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2"
          >
            <button
              type="button"
              onClick={() => handleNodeSelect(skill.id)}
              onMouseEnter={() => handleNodeEnter(skill.id)}
              onMouseLeave={handleNodeLeave}
              onFocus={() => handleNodeEnter(skill.id)}
              onBlur={handleNodeLeave}
              aria-pressed={isSelected}
              aria-label={`Select ${skill.name} from technology orbit`}
              className={cn(
                'group relative flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border transition-[border-color,background-color,opacity,transform,box-shadow] duration-300 sm:h-14 sm:w-14',
                counterClass,
                isSelected || isHovered
                  ? 'z-30 scale-110 border-[var(--color-highlight-red)] bg-[var(--color-elevated-surface)] shadow-[var(--shadow-cherry-focus)]'
                  : emphasized
                    ? 'z-20 border-[var(--color-muted-border)] bg-[var(--color-jet-black)]/95 hover:border-[var(--color-cherry-red)]'
                    : 'z-10 border-[var(--color-muted-border)]/50 bg-[var(--color-jet-black)]/70 opacity-40 hover:opacity-85'
              )}
            >
              <TechnologyIcon
                src={skill.icon}
                alt=""
                fallbackGlyph={skill.fallbackGlyph}
                size={isCompact ? 20 : 24}
              />

              {/* Upright readable node label */}
              <span
                className={cn(
                  'pointer-events-none absolute top-full mt-1.5 rounded-[4px] border px-2 py-0.5 font-[var(--font-mono)] text-[10px] tracking-[0.06em] whitespace-nowrap uppercase transition-opacity duration-200',
                  isSelected || isHovered
                    ? 'border-[var(--color-cherry-border)] bg-[var(--color-jet-black)] text-[var(--color-primary-text)] opacity-100'
                    : 'border-[var(--color-muted-border)]/70 bg-[var(--color-jet-black)]/90 text-[var(--color-secondary-text)] opacity-85'
                )}
              >
                {skill.name}
              </span>
            </button>
          </div>
        );
      })}
    </div>
  );

  return (
    <div
      data-orbit-stage
      className={cn(
        'relative flex flex-col items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-muted-border)] bg-[var(--color-jet-black)]/80 p-5 sm:p-8',
        pauseAnimation && 'cn-orbit-paused'
      )}
    >
      {/* Subtle Cherry Red core backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 m-auto h-64 w-64 rounded-full opacity-45 sm:h-80 sm:w-80"
        style={{
          background:
            'radial-gradient(circle at center, rgba(210, 4, 45, 0.22) 0%, rgba(144, 0, 31, 0.08) 44%, transparent 72%)',
        }}
      />

      {/* Orbital Plane */}
      <div className="relative aspect-square w-full max-w-[330px] sm:max-w-[430px] lg:max-w-[460px]">
        {/* Outer & Inner Rings */}
        {renderRing(ring2Nodes, 'cn-orbit-ring-ccw', 'cn-orbit-counter-ccw', 43)}
        {renderRing(ring1Nodes, 'cn-orbit-ring-cw', 'cn-orbit-counter-cw', 27)}

        {/* Central Core */}
        <div
          data-orbit-core
          className="pointer-events-none absolute top-1/2 left-1/2 z-20 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-[var(--color-cherry-border)] bg-[var(--color-elevated-surface)] text-center shadow-[var(--shadow-cherry-focus)] sm:h-28 sm:w-28"
        >
          <Code2
            className="h-5 w-5 text-[var(--color-highlight-red)] sm:h-6 sm:w-6"
            aria-hidden="true"
          />
          <MonoLabel
            tone="primary"
            className="mt-1.5 text-[10px] font-semibold tracking-[0.12em]"
          >
            {coreLabel}
          </MonoLabel>
        </div>
      </div>

      {/* Subtle Representative Legend */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 self-stretch border-t border-[var(--color-hairline)] pt-3.5">
        <MonoLabel tone="muted" className="text-[10px]">
          REPRESENTATIVE CORE ORBIT ({ring1Skills.length + ring2Skills.length} NODES)
        </MonoLabel>
        <MonoLabel tone="accent" className="text-[10px]">
          SELECT ANY NODE TO INSPECT
        </MonoLabel>
      </div>
    </div>
  );
}
