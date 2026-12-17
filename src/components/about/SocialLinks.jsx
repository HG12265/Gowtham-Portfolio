import { ArrowUpRight, GitBranch, Globe, Mail } from 'lucide-react';
import { MonoLabel } from '../common';

const SOCIAL_ICON_MAP = {
  github: GitBranch,
  linkedin: Globe,
  email: Mail,
};

/**
 * Verified Social & Direct Contact Links.
 * Uses only confirmed GitHub, LinkedIn, and Email destinations with safe rel attributes.
 */
export function SocialLinks({ links = [] }) {
  if (!links.length) {
    return null;
  }

  return (
    <div data-social-group className="flex flex-wrap items-center gap-3">
      {links.map((link) => {
        const Icon = SOCIAL_ICON_MAP[link.id] || ArrowUpRight;
        const externalProps = link.external
          ? { target: '_blank', rel: 'noopener noreferrer' }
          : {};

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
