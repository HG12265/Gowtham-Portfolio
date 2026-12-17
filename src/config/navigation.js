/**
 * Centralized Navigation Architecture
 * Phase 03 enables Home (#hero) and About (#about) only.
 * Future sections remain disabled until their respective phases are implemented.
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
    id: 'about',
    index: '02',
    label: 'About',
    href: '#about',
    enabled: true,
    phase: '03',
  },
  {
    id: 'skills',
    index: '03',
    label: 'Skills',
    href: '#skills',
    enabled: false,
    phase: '04',
  },
  {
    id: 'projects',
    index: '04',
    label: 'Projects',
    href: '#projects',
    enabled: false,
    phase: '05',
  },
  {
    id: 'experience',
    index: '05',
    label: 'Experience',
    href: '#experience',
    enabled: false,
    phase: '06',
  },
  {
    id: 'certifications',
    index: '06',
    label: 'Certifications',
    href: '#certifications',
    enabled: false,
    phase: '07',
  },
  {
    id: 'contact',
    index: '07',
    label: 'Contact',
    href: '#contact',
    enabled: false,
    phase: '08',
  },
];

export const ACTIVE_NAV_ITEMS = NAV_ITEMS.filter((item) => item.enabled);
export const UPCOMING_NAV_ITEMS = NAV_ITEMS.filter((item) => !item.enabled);
