export const COLOR_TOKENS = [
  {
    name: 'Jet Black',
    hex: '#080808',
    variable: '--color-jet-black',
    role: 'Primary canvas & deep void base',
    group: '65% Core Canvas',
  },
  {
    name: 'Secondary Background',
    hex: '#111111',
    variable: '--color-secondary-bg',
    role: 'Section alternation & recessed bands',
    group: '65% Core Canvas',
  },
  {
    name: 'Elevated Surface',
    hex: '#171717',
    variable: '--color-elevated-surface',
    role: 'Cards, panels & interactive containers',
    group: '25% Neutral Surfaces',
  },
  {
    name: 'Smoke Gray',
    hex: '#292929',
    variable: '--color-smoke-gray',
    role: 'Secondary fills & hover elevation',
    group: '25% Neutral Surfaces',
  },
  {
    name: 'Muted Border',
    hex: '#333333',
    variable: '--color-muted-border',
    role: 'Hairline dividers & structural frames',
    group: '25% Neutral Surfaces',
  },
  {
    name: 'Primary Text',
    hex: '#F5F5F5',
    variable: '--color-primary-text',
    role: 'Editorial headings & primary copy',
    group: '25% Neutral Surfaces',
  },
  {
    name: 'Secondary Text',
    hex: '#A1A1AA',
    variable: '--color-secondary-text',
    role: 'Supporting prose & technical metadata',
    group: '25% Neutral Surfaces',
  },
  {
    name: 'Cherry Red',
    hex: '#D2042D',
    variable: '--color-cherry-red',
    role: 'Primary CTA, brand mark & key emphasis',
    group: '10% Crimson Accents',
  },
  {
    name: 'Deep Cherry',
    hex: '#90001F',
    variable: '--color-deep-cherry',
    role: 'Pressed states & ambient depth washes',
    group: '10% Crimson Accents',
  },
  {
    name: 'Highlight Red',
    hex: '#FF3658',
    variable: '--color-highlight-red',
    role: 'Keyboard focus rings & micro-highlights',
    group: '10% Crimson Accents',
  },
];

export const TYPOGRAPHY_SPECIMENS = [
  {
    family: 'Space Grotesk',
    role: 'Primary Headings & Editorial Display',
    token: '--font-display',
    sample: 'GOWTHAM. / Architectural Contrast',
    spec: 'Weight 500–700 · Tight tracking (-0.035em)',
    previewType: 'display',
  },
  {
    family: 'Manrope',
    role: 'Body Content & Interface Copy',
    token: '--font-sans',
    sample:
      'Designed for calm readability across obsidian surfaces, pairing clean geometric rhythm with measured line height.',
    spec: 'Weight 400–600 · Line height 1.65',
    previewType: 'body',
  },
  {
    family: 'JetBrains Mono',
    role: 'Technical Labels & Numerical Tokens',
    token: '--font-mono',
    sample: 'PHASE_01 // #D2042D // 65:25:10 RATIO',
    spec: 'Weight 400–600 · Tracking +0.08em',
    previewType: 'mono',
  },
];

export const FOUNDATION_MODULES = [
  {
    code: '01',
    title: 'Design Tokens & Tailwind Integration',
    detail: 'CSS custom properties mapped to Tailwind v4 @theme utilities.',
    status: 'Verified',
  },
  {
    code: '02',
    title: 'Typography & Fluid Scale',
    detail: 'Space Grotesk, Manrope, and JetBrains Mono with clamp() sizing.',
    status: 'Verified',
  },
  {
    code: '03',
    title: 'GSAP + Lenis Single Ticker',
    detail: 'ScrollTrigger synced via gsap.ticker with reduced-motion guard.',
    status: 'Ready',
  },
  {
    code: '04',
    title: 'WebGL Capability Boundary',
    detail: 'Lazy Suspense + ErrorBoundary + software GPU fallback prepared.',
    status: 'Standby',
  },
];
