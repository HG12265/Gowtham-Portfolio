/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        noir: {
          jet: 'var(--color-jet-black)',
          secondary: 'var(--color-secondary-bg)',
          surface: 'var(--color-elevated-surface)',
          smoke: 'var(--color-smoke-gray)',
          border: 'var(--color-muted-border)',
        },
        crimson: {
          DEFAULT: 'var(--color-cherry-red)',
          cherry: 'var(--color-cherry-red)',
          deep: 'var(--color-deep-cherry)',
          highlight: 'var(--color-highlight-red)',
        },
        ink: {
          primary: 'var(--color-primary-text)',
          secondary: 'var(--color-secondary-text)',
        },
      },
      fontFamily: {
        display: ['var(--font-display)'],
        sans: ['var(--font-sans)'],
        mono: ['var(--font-mono)'],
      },
      fontSize: {
        'display-hero': [
          'clamp(2.75rem, 8vw, 7.5rem)',
          { lineHeight: '0.94', letterSpacing: '-0.04em', fontWeight: '700' },
        ],
        'display-xl': [
          'clamp(2.25rem, 5.5vw, 4.75rem)',
          { lineHeight: '1.0', letterSpacing: '-0.035em', fontWeight: '700' },
        ],
        'display-lg': [
          'clamp(1.75rem, 3.8vw, 3.25rem)',
          { lineHeight: '1.08', letterSpacing: '-0.03em', fontWeight: '600' },
        ],
        'display-md': [
          'clamp(1.375rem, 2.4vw, 2rem)',
          { lineHeight: '1.16', letterSpacing: '-0.02em', fontWeight: '600' },
        ],
        'body-lg': [
          'clamp(1.0625rem, 1.35vw, 1.25rem)',
          { lineHeight: '1.65', letterSpacing: '-0.005em', fontWeight: '400' },
        ],
        'body-base': ['1rem', { lineHeight: '1.65', letterSpacing: '0em', fontWeight: '400' }],
        'label-mono': [
          '0.75rem',
          { lineHeight: '1.4', letterSpacing: '0.14em', fontWeight: '500' },
        ],
      },
      spacing: {
        section: 'var(--space-section)',
        'section-sm': 'var(--space-section-sm)',
        gutter: 'var(--space-gutter)',
      },
      maxWidth: {
        container: 'var(--container-max-width)',
        narrow: 'var(--container-narrow-width)',
      },
      borderRadius: {
        surface: 'var(--radius-surface)',
        pill: 'var(--radius-pill)',
        control: 'var(--radius-control)',
      },
      boxShadow: {
        surface: 'var(--shadow-surface)',
        elevated: 'var(--shadow-elevated)',
        crimson: 'var(--shadow-crimson-glow)',
        'crimson-subtle': 'var(--shadow-crimson-subtle)',
      },
      transitionTimingFunction: {
        cinematic: 'var(--ease-cinematic)',
        snappy: 'var(--ease-snappy)',
      },
      transitionDuration: {
        fast: 'var(--duration-fast)',
        base: 'var(--duration-base)',
        slow: 'var(--duration-slow)',
        cinematic: 'var(--duration-cinematic)',
      },
    },
  },
  plugins: [],
};
