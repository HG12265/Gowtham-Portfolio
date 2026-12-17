/**
 * Centralized Navigation Architecture
 * Future sections are registered here for roadmap consistency, while only
 * destinations implemented in the current phase are enabled as interactive links.
 */
export const NAV_ITEMS = [
  {
    id: 'hero',
    index: '01',
    label: 'Home',
    href: '#hero',
    enabled: true,
    phase: '02',
  },
  {
    id: 'next-chapter',
    index: '02',
    label: 'Next Chapter',
    href: '#next-chapter',
    enabled: true,
    phase: '02',
  },
  {
    id: 'about',
    index: '03',
    label: 'About',
    href: '#about',
    enabled: false,
    phase: '03',
  },
  {
    id: 'skills',
    index: '04',
    label: 'Skills',
    href: '#skills',
    enabled: false,
    phase: '04',
  },
  {
    id: 'projects',
    index: '05',
    label: 'Projects',
    href: '#projects',
    enabled: false,
    phase: '05',
  },
  {
    id: 'experience',
    index: '06',
    label: 'Experience',
    href: '#experience',
    enabled: false,
    phase: '06',
  },
  {
    id: 'contact',
    index: '07',
    label: 'Contact',
    href: '#contact',
    enabled: false,
    phase: '07',
  },
];

export const ACTIVE_NAV_ITEMS = NAV_ITEMS.filter((item) => item.enabled);
export const UPCOMING_NAV_ITEMS = NAV_ITEMS.filter((item) => !item.enabled);
