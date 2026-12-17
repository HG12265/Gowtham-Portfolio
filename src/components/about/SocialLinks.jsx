import { ArrowUpRight, GitBranch, Globe, Mail } from 'lucide-react';
import { cn } from '../../utils/cn';
import { MonoLabel } from '../common';

const SOCIAL_ICON_MAP = {
  github: GitBranch,
  linkedin: Globe,
  email: Mail,
};

/**
 * Social & Direct Contact Links.
 * Supports 'default' (surface button cards for About) and 'minimal' (clean inline links for Hero).
 */
export function SocialLinks({ links = [], variant = 'default', className }) {
  if (!links.length) {
    return null;
  }

  const isMinimal = variant === 'minimal';

  return (
    <div
      data-social-group
      className={cn(
        'flex flex-wrap items-center',
        isMinimal ? 'gap-x-5 gap-y-2' : 'gap-3',
        className
      )}
    >
      {links.map((link) => {
        const Icon = SOCIAL_ICON_MAP[link.id] || ArrowUpRight;
        const externalProps = link.external
          ? { target: '_blank', rel: 'noopener noreferrer' }
          : {};

        if (isMinimal) {
          return (
            <a
              key={link.id}
              data-social-item
              href={link.href}
              aria-label={link.ariaLabel || link.label}
              className="group inline-flex min-h-[44px] items-center gap-2 border-b border-transparent py-1.5 text-[var(--color-secondary-text)] transition-[color,border-color] duration-200 hover:border-[var(--color-cherry-red)] hover:text-[var(--color-primary-text)]"
              {...externalProps}
            >
              <Icon
                className="h-4 w-4 text-[var(--color-cherry-red)] transition-colors group-hover:text-[var(--color-highlight-red)]"
                aria-hidden="true"
              />
              <span className="font-[var(--font-sans)] text-sm font-medium">
                {link.label}
              </span>
              <ArrowUpRight
                className="h-3.5 w-3.5 opacity-60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                aria-hidden="true"
              />
            </a>
          );
        }

        return (
          <a
            key={link.id}
            data-social-item
            href={link.href}
            aria-label={link.ariaLabel || link.label}
            className="group inline-flex min-h-[44px] items-center gap-2.5 rounded-[var(--radius-sm)] border border-[var(--color-muted-border)] bg-[var(--color-elevated-surface)] px-4 py-2 text-[var(--color-primary-text)] transition-[border-color,background-color,transform] duration-200 ease-[var(--ease-cinematic)] hover:border-[var(--color-cherry-red)] hover:bg-[var(--color-smoke-gray)]"
            {...externalProps}
          >
            <Icon
              className="h-4 w-4 text-[var(--color-cherry-red)] transition-colors group-hover:text-[var(--color-highlight-red)]"
              aria-hidden="true"
            />
            <MonoLabel tone="primary" className="text-xs">
              {link.label}
            </MonoLabel>
            <ArrowUpRight
              className="h-3.5 w-3.5 text-[var(--color-secondary-text)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--color-primary-text)]"
              aria-hidden="true"
            />
          </a>
        );
      })}
    </div>
  );
}
