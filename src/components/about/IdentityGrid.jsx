import { Briefcase, GraduationCap, Layers, MapPin, User } from 'lucide-react';
import { MonoLabel } from '../common';

const ICON_MAP = {
  user: User,
  briefcase: Briefcase,
  mapPin: MapPin,
  graduationCap: GraduationCap,
  layers: Layers,
};

/**
 * Editorial Identity Ledger.
 * Uses understated hairline rows and minimalist icons rather than boxed cards,
 * rendering only fields with valid non-empty values.
 */
export function IdentityGrid({ items = [] }) {
  const validItems = items.filter(
    (item) => item && item.label && item.value && String(item.value).trim()
  );

  if (!validItems.length) {
    return null;
  }

  return (
    <dl className="mt-9 border-t border-[var(--color-muted-border)]">
      {validItems.map((item) => {
        const IconComponent = ICON_MAP[item.icon] || Layers;
        return (
          <div
            key={item.id}
            data-identity-row
            className="grid grid-cols-1 gap-1.5 border-b border-[var(--color-hairline)] py-3.5 sm:grid-cols-12 sm:items-center sm:gap-4"
          >
            <dt className="flex items-center gap-2.5 sm:col-span-5">
              <IconComponent
                className="h-3.5 w-3.5 shrink-0 text-[var(--color-cherry-red)]"
                aria-hidden="true"
              />
              <MonoLabel tone="muted" className="text-[11px]">
                {item.label}
              </MonoLabel>
            </dt>
            <dd className="font-[var(--font-sans)] text-sm font-medium text-[var(--color-primary-text)] sm:col-span-7 sm:text-[15px]">
              {item.value}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
