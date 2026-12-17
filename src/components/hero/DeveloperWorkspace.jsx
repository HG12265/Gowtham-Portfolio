import { useRef, useState } from 'react';
import { FileCode2, Pause, Play } from 'lucide-react';
import { SKILLS_BY_ID } from '../../data/portfolioData';
import { useWorkspaceAnimation } from '../../hooks/useWorkspaceAnimation';
import { cn } from '../../utils/cn';
import { MonoLabel } from '../common';
import { FloatingTechnology } from './FloatingTechnology';
import { WorkspaceCode } from './WorkspaceCode';

/* Positioned cleanly outside the editor header and code bounds */
const WORKSPACE_TECH_BADGES = [
  {
    id: 'react',
    floatVariant: 'a',
    positionClass: 'sm:-top-11 sm:left-3 lg:left-2',
  },
  {
    id: 'nodejs',
    floatVariant: 'b',
    positionClass: 'sm:-top-11 sm:right-3 lg:right-2',
  },
  {
    id: 'python',
    floatVariant: 'b',
    positionClass: 'sm:-bottom-12 sm:left-6 lg:left-5',
  },
  {
    id: 'mysql',
    floatVariant: 'a',
    positionClass: 'sm:-bottom-12 sm:right-5 lg:right-4',
  },
];

/**
 * Cinematic Developer Workspace.
 * Lightweight CSS/SVG/GSAP hero visual featuring 3D-perspective layered surfaces,
 * restrained Cherry Red ambient lighting, semantic developer.js editor,
 * non-overlapping floating technology badges, and offscreen/pause motion controls.
 */
export function DeveloperWorkspace({
  introComplete = true,
  reducedMotion = false,
  inView = true,
  isPageVisible = true,
}) {
  const workspaceRef = useRef(null);
  const tiltRef = useRef(null);
  const [isManuallyPaused, setIsManuallyPaused] = useState(false);

  const shouldPauseAmbient =
    isManuallyPaused || reducedMotion || !inView || !isPageVisible;

  useWorkspaceAnimation({
    workspaceRef,
    tiltRef,
    introComplete,
    reducedMotion,
    inView,
    isPageVisible,
    isPaused: isManuallyPaused,
  });

  return (
    <div
      ref={workspaceRef}
      className={cn(
        'cn-workspace-stage relative mx-auto w-full max-w-[520px] py-2 sm:px-6 sm:py-14',
        shouldPauseAmbient && 'cn-workspace-paused'
      )}
    >
      {/* Restrained Cherry Red ambient lighting behind editor */}
      <div
        data-ws-backdrop
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 m-auto h-[84%] w-[90%] rounded-full opacity-60"
        style={{
          background:
            'radial-gradient(circle at 56% 46%, rgba(210, 4, 45, 0.24) 0%, rgba(144, 0, 31, 0.08) 46%, transparent 72%)',
        }}
      />

      {/* 3D Perspective Tilt Plane */}
      <div ref={tiltRef} className="cn-workspace-tilt relative">
        <div className="cn-workspace-float relative">
          {/* Layered Architectural Background Surfaces */}
          <div
            data-ws-layer
            aria-hidden="true"
            className="cn-editor-layer-back pointer-events-none absolute inset-0 hidden rounded-[var(--radius-md)] sm:block"
          />
          <div
            data-ws-layer
            aria-hidden="true"
            className="cn-editor-layer-mid pointer-events-none absolute inset-0 hidden rounded-[var(--radius-md)] sm:block"
          />

          {/* Main Floating Code Editor with subtle dark glassmorphism */}
          <div
            data-ws-editor
            className="cn-editor-window relative z-10 overflow-hidden rounded-[var(--radius-md)] border border-white/10 bg-[#111115]/85 backdrop-blur-md"
          >
            {/* Top Cherry Red rim accent */}
            <div
              aria-hidden="true"
              className="h-px w-full bg-gradient-to-r from-transparent via-[var(--color-cherry-red)] to-transparent"
            />

            {/* Refined Editor Title Bar */}
            <div className="flex items-center justify-between border-b border-[var(--color-hairline)] bg-[var(--color-secondary-bg)]/95 px-4 py-2.5">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-cherry-red)]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-smoke-gray)]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-smoke-gray)]" />
                </div>

                <div className="inline-flex items-center gap-1.5 rounded-t-[4px] border border-white/[0.08] border-b-2 border-b-[var(--color-cherry-red)] bg-[var(--color-jet-black)] px-2.5 py-1">
                  <FileCode2
                    className="h-3.5 w-3.5 text-[var(--color-highlight-red)]"
                    aria-hidden="true"
                  />
                  <MonoLabel
                    tone="primary"
                    className="text-[11px] tracking-[0.02em] normal-case"
                  >
                    developer.js
                  </MonoLabel>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <MonoLabel
                  tone="muted"
                  className="hidden text-[10px] tracking-[0.08em] sm:inline"
                >
                  UTF-8 · JS
                </MonoLabel>

                {!reducedMotion && (
                  <button
                    type="button"
                    onClick={() => setIsManuallyPaused((prev) => !prev)}
                    aria-pressed={isManuallyPaused}
                    aria-label={
                      isManuallyPaused
                        ? 'Resume workspace animation'
                        : 'Pause workspace animation'
                    }
                    title={
                      isManuallyPaused
                        ? 'Resume workspace motion'
                        : 'Pause workspace motion'
                    }
                    className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[4px] border border-[var(--color-muted-border)] bg-[var(--color-jet-black)] text-[var(--color-secondary-text)] transition-colors hover:border-[var(--color-cherry-red)] hover:text-[var(--color-primary-text)]"
                  >
                    {isManuallyPaused ? (
                      <Play className="h-3 w-3 text-[var(--color-highlight-red)]" aria-hidden="true" />
                    ) : (
                      <Pause className="h-3 w-3" aria-hidden="true" />
                    )}
                  </button>
                )}
              </div>
            </div>

            {/* Semantic Illustrative Code */}
            <WorkspaceCode />
          </div>

          {/* Desktop/Tablet Floating Technology Badges positioned outside editor frame */}
          <div className="hidden sm:block">
            {WORKSPACE_TECH_BADGES.map(({ id, floatVariant, positionClass }) => {
              const skill = SKILLS_BY_ID[id];
              if (!skill) return null;
              return (
                <FloatingTechnology
                  key={id}
                  name={skill.name}
                  icon={skill.icon}
                  fallbackGlyph={skill.fallbackGlyph}
                  floatVariant={floatVariant}
                  className={cn('absolute z-20', positionClass)}
                />
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile Compact Row below Editor (prevents overlapping code on <640px) */}
      <div className="mt-3.5 grid grid-cols-2 gap-2 sm:hidden">
        {WORKSPACE_TECH_BADGES.map(({ id, floatVariant }) => {
          const skill = SKILLS_BY_ID[id];
          if (!skill) return null;
          return (
            <FloatingTechnology
              key={`mobile-${id}`}
              name={skill.name}
              icon={skill.icon}
              fallbackGlyph={skill.fallbackGlyph}
              floatVariant={floatVariant}
            />
          );
        })}
      </div>
    </div>
  );
}
