# GOWTHAM. — Crimson Noir Portfolio (Phase 01)

A custom-engineered, cinematic personal portfolio built around the **Crimson Noir** visual identity.  
**Current Milestone:** Phase 01 — Project Foundation & Design System.

> **Scope Notice:** Phase 01 delivers only the foundational architecture, design system tokens, typography scale, motion infrastructure, WebGL capability boundary, and a temporary design system preview. Production homepage, 3D hero, preloader, and content sections belong to Phase 02+ after manual approval.

---

## Technology Stack

- **Framework & Build:** React 19, Vite, JavaScript (ES Modules)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) + CSS Custom Properties
- **Motion & Smooth Scroll:** GSAP, GSAP ScrollTrigger, `@gsap/react`, Lenis
- **3D / WebGL Ready Stack:** Three.js, React Three Fiber (`@react-three/fiber`), Drei (`@react-three/drei`)
- **Iconography:** Lucide React
- **Code Quality:** ESLint (`@eslint/js`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`)

---

## Installation

```bash
npm install
```

## Development & Build Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start local Vite development server |
| `npm run lint` | Run ESLint across all JavaScript/JSX files |
| `npm run build` | Bundle optimized production build into `dist/` |
| `npm run preview` | Preview the production `dist/` build locally |

---

## Folder Architecture

```text
Gowtham-Portfolio
├── public
│   ├── images
│   ├── models
│   ├── textures
│   ├── fonts
│   └── documents
├── src
│   ├── assets
│   ├── components
│   │   ├── common        # Button, Monogram, SectionHeading, SurfaceCard, Typography
│   │   ├── layout        # Container, SectionWrapper, AmbientBackdrop
│   │   ├── animations    # Reveal (GSAP + ScrollTrigger wrapper)
│   │   └── three         # SceneBoundary (lazy Suspense + WebGL fallback)
│   ├── sections          # DesignSystemPreview (Phase 01 temporary page)
│   ├── hooks             # useReducedMotion, useMotion, useMediaQuery
│   ├── context           # MotionContext + MotionProvider
│   ├── data              # designSystem.js token metadata
│   ├── config            # theme.js, animation.js
│   ├── styles            # tokens.css, globals.css
│   ├── utils             # cn.js, motion.js, webgl.js
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── eslint.config.js
├── package.json
├── vite.config.js
├── .gitignore
└── README.md
```

---

## Crimson Noir Colour Palette

Visual distribution target: **~65% Jet Black**, **~25% Smoke Gray & neutral surfaces**, **~10% Cherry Red accents**.

| Token | Hex | CSS Variable | Role |
| --- | --- | --- | --- |
| Jet Black | `#080808` | `--color-jet-black` | Primary canvas & deep void base |
| Secondary Background | `#111111` | `--color-secondary-bg` | Recessed section bands |
| Elevated Surface | `#171717` | `--color-elevated-surface` | Cards & interactive containers |
| Smoke Gray | `#292929` | `--color-smoke-gray` | Secondary fills & hover surface |
| Muted Border | `#333333` | `--color-muted-border` | Structural hairlines & frames |
| Cherry Red | `#D2042D` | `--color-cherry-red` | Primary CTA & strategic accents |
| Deep Cherry | `#90001F` | `--color-deep-cherry` | Pressed states & ambient depth |
| Highlight Red | `#FF3658` | `--color-highlight-red` | Keyboard focus & micro-highlights |
| Primary Text | `#F5F5F5` | `--color-primary-text` | Headings & primary copy |
| Secondary Text | `#A1A1AA` | `--color-secondary-text` | Supporting prose & metadata |

---

## Typography System

- **Space Grotesk (`--font-display`):** Primary headings and editorial display marks with tight letter spacing (`-0.035em` display, `-0.02em` headings).
- **Manrope (`--font-sans`):** Body copy and interface descriptions with balanced line height (`1.65`).
- **JetBrains Mono (`--font-mono`):** Technical indices, hex labels, diagnostics, and numeric tokens (`+0.08em` tracking).
- Fluid sizing via CSS `clamp()` scales smoothly from `320px` mobile to `1920px+` desktop with system font fallbacks.

---

## Animation & 3D Architecture

- **Centralized Registration (`src/config/animation.js`):** Registers GSAP `ScrollTrigger` and `useGSAP` once and defines timing, easing, and stagger tokens.
- **Single-Ticker Sync (`src/context/MotionContext.jsx`):** Lenis runs with `autoRaf: false` and is driven by `gsap.ticker`, emitting `ScrollTrigger.update()` on scroll so there are zero duplicate `requestAnimationFrame` loops.
- **Reduced Motion (`prefers-reduced-motion`):** Automatically disables Lenis smooth wheel interpolation, collapses CSS transitions, and snaps GSAP reveals to their final visible state.
- **Touch & Keyboard Preservation:** `syncTouch: false` keeps native mobile touch momentum intact, and keyboard scrolling remains unobstructed.
- **WebGL Readiness (`src/utils/webgl.js` & `src/components/three/SceneBoundary.jsx`):** Probes WebGL/WebGL2 support and software-renderer heuristics while wrapping future lazy-loaded 3D components in `React.Suspense` and an error boundary. No heavy 3D scene is loaded in Phase 01.

---

## Phase 01 Implementation Details

- Installed and configured React, Vite, Tailwind CSS v4, GSAP + ScrollTrigger + `@gsap/react`, Three.js, React Three Fiber, Drei, Lenis, Lucide React, and ESLint.
- Established design tokens, typography hierarchy, layout primitives (`Container`, `SectionWrapper`, `AmbientBackdrop`), UI primitives (`Button`, `SurfaceCard`, `SectionHeading`, `Monogram`, `Typography`), and animation wrappers (`Reveal`).
- Built `DesignSystemPreview` showcasing the `G.` monogram, `GOWTHAM.` header, interactive hex-copy colour swatches, typography specimens, button states, sample `SurfaceCard`, live motion/WebGL diagnostics, and Phase 01 foundation status.

---

## Manual Testing Instructions

1. Start the dev server with `npm run dev` and open the printed local URL in Chrome/Edge/Firefox.
2. Open DevTools Console and confirm **zero** runtime errors or React warnings.
3. Resize the viewport through **320px, 375px, 768px, 1024px, 1440px, and 1920px** and verify zero horizontal scrollbar/overflow.
4. Press `Tab` repeatedly from the top of the page to verify the **Skip to content** link, visible `#FF3658` focus outlines, and interactive swatch copy & button triggers.
5. Enable **Reduce Motion** in OS settings or DevTools Rendering (`prefers-reduced-motion: reduce`) and reload to confirm immediate reveal states and standard scrolling without smooth-scroll lag.
6. Run `npm run lint` and `npm run build` to verify clean static checks and production bundling.
