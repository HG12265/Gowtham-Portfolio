# GOWTHAM. — Crimson Noir Portfolio (Phase 03)

A custom-engineered, cinematic personal portfolio built around the **Crimson Noir** visual identity.  
**Current Milestone:** Phase 03 — Cinematic About Me & Verified Personal Identity (Phases 01 & 02 preserved).

> **Scope Notice:** Phase 03 delivers the verified About Me chapter (`02 — PERSONAL IDENTITY`), authentic portrait presentation with monogram fallback, refined Hero identity copy, and centralized data preparation for Phases 04–07. Skills, Projects, Education, Experience, Certifications, and Contact sections are intentionally NOT rendered yet and await later phases after manual approval.

---

## Technology Stack

- **Framework & Build:** React 19, Vite, JavaScript (ES Modules)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) + CSS Custom Properties (`tokens.css`, `globals.css`, `homepage.css`, `about.css`)
- **Motion & Smooth Scroll:** GSAP, GSAP ScrollTrigger, `@gsap/react`, Lenis
- **3D / WebGL Stack:** Three.js, React Three Fiber (`@react-three/fiber`), Drei (`@react-three/drei`)
- **Iconography:** Lucide React
- **Code Quality:** ESLint (`@eslint/js`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`)

---

## Installation & Commands

```bash
npm install
```

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start local Vite development server (`http://localhost:5173/`) |
| `npm run lint` | Run ESLint across all JavaScript/JSX files |
| `npm run build` | Bundle optimized production build into `dist/` |
| `npm run preview` | Preview the production `dist/` build locally |

> **Dev-only Design System Reference:** While running `npm run dev`, append `?preview=design-system` to inspect the Phase 01 `DesignSystemPreview` tokens page. Production builds keep it off the default public homepage.

---

## Folder Architecture

```text
Gowtham-Portfolio
├── public
│   ├── documents / fonts / models / textures
│   ├── images/gowtham-portrait.webp
│   └── favicon.svg
├── src
│   ├── assets
│   ├── components
│   │   ├── about         # AboutNarrative, IdentityGrid, PersonalWordmark, PortraitFrame, ProfessionalHighlights, SocialLinks
│   │   ├── animations    # CinematicPreloader, KineticText, MagneticButton, Reveal, ScrollIndicator
│   │   ├── common        # Button, Monogram, SectionHeading, SurfaceCard, Typography
│   │   ├── layout        # AmbientBackdrop, Container, MobileMenu, Navbar, SectionWrapper
│   │   └── three         # CrimsonSculpture, HeroScene, SceneBoundary, SceneFallback, SceneLighting
│   ├── config            # animation.js, navigation.js, theme.js
│   ├── context           # motion-context.js, MotionContext.jsx
│   ├── data              # designSystem.js, portfolioData.js
│   ├── hooks             # useAboutAnimation, useHeroAnimation, useInViewport, useMediaQuery, useMotion, usePageVisibility, usePointerPosition, useReducedMotion
│   ├── sections          # HeroSection, AboutSection, SectionTransition, DesignSystemPreview (dev-only)
│   ├── styles            # tokens.css, globals.css, homepage.css, about.css
│   ├── utils             # cn.js, motion.js, webgl.js
│   ├── App.jsx
│   └── main.jsx
├── eslint.config.js
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## Phase 03 Implementation Summary

### 1. Verified Personal Information Sources
- **Primary Source:** Verified resume-derived profile supplied for Phase 03 (`G. Gowtham`, Full Stack Developer / MCA Candidate at Periyar University, Salem, Tamil Nadu, India; BCA from AVS Arts & Science College, Omalur; four featured projects; two internships; Department President leadership).
- **Supplementary References:** Existing portfolio (`https://itsgowtham.vercel.app/`), LinkedIn (`https://www.linkedin.com/in/gowtham-g-b75990292/`), GitHub (`https://github.com/HG12265`). Any discrepancies (such as an additional health-tech project on the legacy Vercel site) are documented without altering resume-derived counts.
- **Confirmed Portrait Asset:** Supplied studio portrait converted cleanly to `public/images/gowtham-portrait.webp` (`1122 × 1402`, 4:5 aspect ratio).

### 2. Centralized Portfolio Data (`src/data/portfolioData.js`)
- Houses `profile`, refined `hero` identity copy (`FULL STACK DEVELOPER · MCA CANDIDATE`), `about` (4 verified biography paragraphs + focus areas), `socialLinks`, `ABOUT_IDENTITY_DETAILS` (filtering empty optional values), and `ABOUT_HIGHLIGHTS` (deriving `04` Featured Projects and `02` Internships directly from centralized arrays).
- Also prepares structured data for Phases 04–07 (`skills`, `featuredProjects`, `education`, `internships`, `leadership`, `certifications`, `achievements`) without rendering those sections in Phase 03.

### 3. Replacing / Updating the Portrait (`PortraitFrame.jsx`)
- Replace `public/images/gowtham-portrait.webp` (recommended 4:5 aspect ratio) and update `PORTFOLIO_DATA.profile.portrait` dimensions/alt text if needed.
- If the image path is omitted or fails to load (`onError`), `PortraitFrame` renders a custom Crimson Noir `G.` monogram artwork inside the same `aspect-[4/5]` frame with zero layout shift.

### 4. About Section Animation Choreography (`useAboutAnimation.js`)
- Coordinates via `useGSAP` + `ScrollTrigger` (`once: true` for entrances, `scrub: 0.7` for reversible portrait parallax):
  1. Top cherry-red gradient hairline + `02 — PERSONAL IDENTITY` eyebrow
  2. Masked `Behind the identity.` heading reveal
  3. Portrait curtain sweep + `1.08 → 1.0` scale settle + corner accent reveal
  4. Staggered 4-paragraph biography, focus areas, and identity ledger rows
  5. Restrained count-up for `04` Featured Projects and `02` Internships (`sr-only` final values always exposed immediately)
  6. Social links and decorative `Gowtham G.` typographic wordmark reveal

### 5. Navigation & Social Integration
- `src/config/navigation.js` enables `Home` (`#hero`) and `About` (`#about`) only, replacing `Next Chapter`. `MotionContext.scrollTo` maps legacy `#next-chapter` targets to `#about` without duplicate DOM IDs.
- `Explore My World` CTA, `Scroll to Explore`, desktop navbar, and mobile drawer scroll cleanly to `#about` with fixed-header offset (`-20px` + `scroll-margin-top: 72px`).
- `SocialLinks.jsx` renders accessible links for GitHub, LinkedIn (`target="_blank" rel="noopener noreferrer"`), and Email (`mailto:itsgowtham.dev@gmail.com`).

### 6. Responsive, Accessibility & Performance Considerations
- **Responsive:** Desktop sticky left portrait + right narrative (`lg:grid-cols-12`); stacked editorial composition on mobile (`320px–767px`) with fine-pointer tilt disabled on touch devices.
- **Accessibility:** Single `<h1>` in Hero + `<h2>` in About, `sr-only` final highlight values, visible `#FF3658` focus rings, keyboard-navigable social links, and full `prefers-reduced-motion` support (skips curtain, parallax, pointer tilt, and count-up).
- **Performance:** Lazy-loaded `gowtham-portrait.webp` with explicit `width`/`height` (`1122×1402`) to avoid CLS, single unified `gsap.ticker`, and preserved offscreen Three.js `frameloop` suspension in Hero.

---

## Earlier Phase Foundations (Preserved)
- **Phase 01:** Crimson Noir CSS custom properties (`65%` Jet Black `#080808`/`#111111`, `25%` Smoke/Neutrals `#171717`/`#292929`/`#333333`/`#F5F5F5`/`#A1A1AA`, `10%` Cherry Red `#D2042D`/`#90001F`/`#FF3658`), `Space Grotesk` / `Manrope` / `JetBrains Mono` fluid scale, and reusable primitives.
- **Phase 02:** `CinematicPreloader` (`sessionStorage` + Skip/Escape), `Navbar` + `MobileMenu`, `HeroSection` with `KineticText`, `MagneticButton`, `ScrollIndicator`, and lazy-loaded Three.js `CrimsonSculpture` + `SceneLighting` + `SceneFallback`.

---

## Manual Acceptance Testing

1. Run `npm run lint`, `npm run build`, and `npm run dev` (`http://localhost:5173/`).
2. Verify Hero updates (`FULL STACK DEVELOPER · MCA CANDIDATE` and `Building scalable web applications and meaningful digital experiences.`) and confirm `Explore My World` / `Scroll to Explore` / `02 About` scroll smoothly to `#about`.
3. Verify `AboutSection` displays `Behind the identity.`, `PortraitFrame` (`gowtham-portrait.webp`), all 4 biography paragraphs, 5 identity details, highlights (`04`, `02`, `MCA`), decorative wordmark, and GitHub / LinkedIn / Email links.
4. Test missing/invalid `portrait.src` to confirm clean `G.` monogram fallback, and test `320px–1920px` responsiveness, keyboard `Tab` focus, mobile drawer close/scroll-lock cleanup, and `prefers-reduced-motion: reduce`.

---

## Known Limitations & Future Phase Data Preparation
- Centralized data for Phase 04 (`skills`), Phase 05 (`featuredProjects`), Phase 06 (`education`, `internships`, `leadership`), and Phase 07 (`certifications`, `achievements`) is prepared in `src/data/portfolioData.js` and remains unrendered in Phase 03.
- Live automated Chrome DevTools inspection requires Chrome remote debugging to be enabled (`chrome://inspect/#remote-debugging`).
