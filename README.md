# GOWTHAM. — Crimson Noir Portfolio (Phase 04.2)

A custom-engineered, cinematic personal portfolio built around the **Crimson Noir** visual identity.  
**Current Milestone:** Phase 04.2 — Homepage Right-Side Visual Replacement & Performance Optimization (Phases 01–04.1 foundations preserved).

> **Scope Notice:** Phase 04.2 replaces the homepage Three.js sculpture with the lightweight **Cinematic Developer Workspace** (`DeveloperWorkspace`, `WorkspaceCode`, `FloatingTechnology`), removes Three.js/React Three Fiber/Drei from the public production bundle, and resolves runtime rendering bottlenecks while preserving the approved Hero left side, About, and Skills sections. Projects, Education, Experience, Certifications, Contact, and Resume download belong to Phase 05+ after manual approval.

---

## Technology Stack

- **Framework & Build:** React 19, Vite, JavaScript (ES Modules)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) + CSS Custom Properties (`tokens.css`, `globals.css`, `homepage.css`, `about.css`, `skills.css`)
- **Motion & Smooth Scroll:** GSAP, GSAP ScrollTrigger, `@gsap/react`, Lenis
- **3D / WebGL Stack:** Three.js, React Three Fiber (`@react-three/fiber`), Drei (`@react-three/drei`) — Hero only; Phase 04 uses lightweight SVG, CSS, and GSAP
- **Iconography:** Lucide React (interface controls) + local custom SVG technology marks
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

> **Dev-only Design System Reference:** While running `npm run dev`, append `?preview=design-system` to inspect the Phase 01 `DesignSystemPreview` tokens page.

---

## Folder Architecture

```text
Gowtham-Portfolio
├── public
│   ├── documents / fonts / models / textures (.gitkeep)
│   ├── images
│   │   ├── gowtham-portrait.webp
│   │   └── technologies/*.svg     # 15 local SVG technology marks
│   └── favicon.svg
├── src
│   ├── assets (.gitkeep)
│   ├── components
│   │   ├── about         # AboutNarrative, IdentityGrid, PersonalWordmark, PortraitFrame, ProfessionalHighlights, SocialLinks
│   │   ├── animations    # CinematicPreloader, KineticText, MagneticButton, Reveal, ScrollIndicator
│   │   ├── common        # Button, Monogram, SectionHeading, SurfaceCard, Typography
│   │   ├── layout        # AmbientBackdrop, Container, MobileMenu, Navbar, SectionWrapper
│   │   ├── skills        # FullStackArchitecture, MotionPauseControl, SkillBentoGrid, SkillCategoryCard, SkillCategoryFilter, TechnologyDetailPanel, TechnologyIcon, TechnologyMarquee, TechnologyOrbit
│   │   └── three         # CrimsonSculpture, HeroScene, SceneBoundary, SceneFallback, SceneLighting
│   ├── config            # animation.js, navigation.js, theme.js
│   ├── context           # motion-context.js, MotionContext.jsx
│   ├── data              # designSystem.js, portfolioData.js
│   ├── hooks             # useAboutAnimation, useHeroAnimation, useInViewport, useMediaQuery, useMotion, useOrbitInteraction, usePageVisibility, usePointerPosition, useReducedMotion, useSkillsAnimation
│   ├── sections          # HeroSection, AboutSection, SkillsSection, SectionTransition, DesignSystemPreview (dev-only)
│   ├── styles            # tokens.css, globals.css, homepage.css, about.css, skills.css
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

## Phase 04.2 Visual Replacement & Performance Summary

- **Cinematic Developer Workspace (`src/components/hero/`):** Replaced the public Hero 3D canvas with a lightweight CSS/SVG/GSAP floating `developer.js` editor (`DeveloperWorkspace.jsx`, `WorkspaceCode.jsx`, `FloatingTechnology.jsx`, `developer-workspace.css`) displaying illustrative syntax-highlighted Crimson Noir branding code, layered dark depth planes, four self-hosted SVG technology badges (`React.js`, `Node.js`, `Python`, `MySQL`), cached-rect fine-pointer 3D tilt (`±4deg`, zero per-frame DOM layout reads), and a workspace motion pause/resume button.
- **Public Three.js Removal & Dev Isolation:** Removed `HeroScene` from `HeroSection.jsx` and gated `?preview=sculpture` and `?preview=design-system` behind `import.meta.env.DEV` in `App.jsx`, eliminating `984+ kB` of WebGL/R3F/Drei vendor chunks from production `dist/`.
- **Runtime Bottlenecks Resolved:**
  - Removed synchronous WebGL context creation (`getGraphicsCapability()`) from `MotionContext.jsx` on public homepage mount.
  - Replaced `AmbientBackdrop.jsx`'s continuous 60fps `gsap.ticker` CSS-variable radial-gradient repaint loop with pure static CSS layers and visibility-paused particles.
  - Removed expensive fixed-header `backdrop-blur-md` compositor blurring in `Navbar.jsx`.
  - Removed permanent `will-change` declarations on static headings and portrait media.
  - Added constrained-device fallback (`hardwareConcurrency <= 2` or `deviceMemory <= 2`) in `MotionContext.jsx` and offscreen/visibility pause controls in `useWorkspaceAnimation.js`.

---

## Phase 04.1 Refinement Summary

- **Homepage Composition (`HeroSection.jsx`, `homepage.css`, `useHeroAnimation.js`):** Balanced two-column desktop layout (~58% content left, ~42% 3D sculpture right) featuring `HELLO, I'M`, title-case `Gowtham.`, prominent `Full Stack Developer` designation, `MCA Candidate · Periyar University`, `Salem, Tamil Nadu, India`, professional introduction, `Explore Portfolio` (`#about`) + `View Skills` (`#skills`) CTAs, minimal social links (`GitHub`, `LinkedIn`, `Email`), and scroll indicator.
- **3D Sculpture & Lighting (`CrimsonSculpture.jsx`, `SceneLighting.jsx`, `HeroScene.jsx`):** Raised metallic crimson albedo (`#9c0929`), added neutral hemisphere and front-left fill lights alongside cherry-red rim lighting, thinned outer orbital rings, and scaled sculpture proportionally (`0.9` desktop / `0.8` mobile, camera `z: 5.8`, `fov: 36`) so all facets remain legible throughout rotation.
- **Global Public Content Cleanup:** Removed public-facing `PORTFOLIO // EDITION 04`, `INTERACTIVE SCULPTURE // STUDIO NO. 01`, `EXHIBITION READY`, `FUTURE PHASES`, `Resume-verified`, `RESUME-LISTED PROJECT EVIDENCE`, and `Resume-listed` wording; replaced `RESUME-LISTED PROJECT EVIDENCE` in `TechnologyDetailPanel.jsx` with `Related Projects` and `02 — PERSONAL IDENTITY` with `02 — ABOUT ME`, preserving all 15 verified skills, 5 categories, 4 project records, and factual associations.

---

## Phase 04 Implementation Summary

### 1. Skills Data Architecture & 15 Verified Capabilities (`src/data/portfolioData.js`)
Authoritative `skillCategories` (5 categories) and `skillsList` (15 unique capabilities) with stable IDs (`SKILLS_BY_ID`, `CATEGORIES_BY_ID`, `PROJECTS_BY_ID`):
- **01 — Programming (1):** `Python`
- **02 — Frontend Development (4):** `React.js`, `Next.js`, `HTML`, `CSS`
- **03 — Backend Development (4):** `Node.js`, `Express.js`, `FastAPI`, `RESTful APIs` (explicitly marked as an architectural capability)
- **04 — Databases (2):** `MySQL`, `MongoDB`
- **05 — Development & Deployment (4):** `Git`, `GitHub`, `Docker`, `cPanel`

Portfolio rendering technologies (GSAP, Three.js, Lenis, Tailwind CSS) remain excluded from Gowtham's verified skill list, and zero proficiency percentages or ratings are fabricated.

### 2. Project Association Rules
`TechnologyDetailPanel.jsx` resolves `relatedProjectIds` directly against `PROJECTS_BY_ID` using only resume-confirmed associations:
- **Periyar University Academic Portal – Schools & Departments:** `Next.js`, `Node.js`, `Express.js`, `MySQL`
- **Computer Science Department – PG Entrance Examination Portal:** `React.js`, `FastAPI`, `Python`, `MySQL`
- **Periyar University – Ph.D. Entrance Examination Portal:** `React.js`, `FastAPI`, `Python`, `MySQL`
- **Computer Science Department – Mentor-Mentee Management System:** `React.js`, `Node.js`, `Express.js`, `MySQL`

Technologies without project evidence (`HTML`, `CSS`, `RESTful APIs`, `MongoDB`, `Git`, `GitHub`, `Docker`, `cPanel`) omit the project association block.

### 3. Technology Logos & Fallback (`public/images/technologies/`, `TechnologyIcon.jsx`)
- All 15 SVG brand marks are custom-authored, self-hosted local vector assets (`public/images/technologies/<id>.svg`) in monochrome `#F5F5F5` / `#A1A1AA` with restrained `#FF3658` Crimson Noir accents, avoiding external network requests and licensing ambiguity.
- `TechnologyIcon.jsx` tracks image load errors and renders a crisp typographic monogram badge (`fallbackGlyph`) whenever a path is missing or invalid.

### 4. Interactive Orbit, Category Filter, Bento Grid & Detail Panel
- **TechnologyOrbit (`TechnologyOrbit.jsx`, `useOrbitInteraction.js`):** Concentric SVG rings + radial core spokes with synchronized CSS counter-rotation keeping every icon upright (`8` representative core nodes on desktop, `6` compact nodes on `<640px` mobile). Emphasizes active categories, highlights selected/hovered nodes, dims unrelated nodes without hiding them, and pauses on interaction, manual toggle, offscreen, hidden tab, or `prefers-reduced-motion`.
- **Category Filter (`SkillCategoryFilter.jsx`):** `All` + 5 category `aria-pressed` buttons deriving live counts from `skillsList`.
- **Asymmetric Bento Grid (`SkillBentoGrid.jsx`, `SkillCategoryCard.jsx`):** `5 / 7`, `7 / 5`, `12` desktop grid rhythm with fine-pointer directional radial illumination (`--card-mx`, `--card-my`), zero card tilting, and full-width adaptation when filtered.
- **Detail Panel (`TechnologyDetailPanel.jsx`):** Integrated `TECHNOLOGY PROFILE` card synchronized across Orbit, Bento Grid, Architecture, and Marquee selections.

### 5. Conceptual Full-Stack Architecture & Marquee
- **FullStackArchitecture (`FullStackArchitecture.jsx`):** Shows `Presentation (React.js, Next.js, HTML, CSS)` ↔ `RESTful APIs` ↔ `Alternative Backend Stacks (Option A: Node.js + Express.js OR Option B: Python + FastAPI)` ↔ `Persistence (MySQL, MongoDB)`, with `Git`, `GitHub`, `Docker`, and `cPanel` separated into a dashed supporting DevOps/deployment rail outside runtime requests.
- **TechnologyMarquee (`TechnologyMarquee.jsx`) & MotionPauseControl:** Displays all 15 capabilities in a seamless infinite strip with hover/focus pause, manual pause/resume button, offscreen/visibility suspension, duplicate Track B hidden via `aria-hidden="true"`, and static wrapped index under `prefers-reduced-motion`.

### 6. GSAP Choreography, Navigation, Accessibility & Performance
- **`useSkillsAnimation.js`:** Independent ScrollTrigger reveals for chapter header, orbit stage, category filter, Bento cards, architecture layers, and marquee, using unified `gsap.ticker` with zero extra WebGL canvases or `requestAnimationFrame` loops.
- **`navigation.js`:** Enables `01 — Home`, `02 — About`, and `03 — Skills` (`#skills`); keeps future sections disabled.

---

## Earlier Phase Foundations (Preserved)
- **Phase 01:** Crimson Noir CSS tokens (`65%` Jet Black, `25%` neutrals, `10%` Cherry Red), fluid typography (`Space Grotesk`, `Manrope`, `JetBrains Mono`), and reusable primitives.
- **Phase 02:** `CinematicPreloader`, `Navbar` + `MobileMenu`, `HeroSection` with kinetic `GOWTHAM.` + lazy-loaded Three.js `CrimsonSculpture` + `SceneFallback`.
- **Phase 03:** `AboutSection` (`02 — PERSONAL IDENTITY`) with `gowtham-portrait.webp` + `G.` monogram fallback, 4 verified biography paragraphs, identity ledger, resume-derived highlights (`04`, `02`, `MCA`), decorative wordmark, and GitHub / LinkedIn / Email links.

---

## Manual Testing Instructions
1. Run `npm run lint`, `npm run build`, and `npm run dev` (`http://localhost:5173/`).
2. Navigate to `#skills` via desktop navbar (`03 Skills`), mobile `MENU`, or direct URL hash.
3. Click each category filter (`All`, `Programming`, `Frontend`, `Backend`, `Databases`, `Dev Tools`) and verify live counts (`15` total across 5 categories), orbit emphasis, and full-width filtered Bento layout.
4. Select technologies from the Orbit, Bento Grid, Architecture diagram, and Marquee to confirm `TechnologyDetailPanel` updates accurately (and omits project associations for `HTML`, `CSS`, `MongoDB`, `Docker`, `cPanel`, etc.).
5. Test **Pause Motion** / **Resume Motion**, hover/focus marquee pause, keyboard `Tab` traversal (confirming duplicate marquee items are skipped), `320px–1920px` responsive overflow, and `prefers-reduced-motion: reduce`.

---

## Known Limitations & Phase 05 Integration Points
- Phase 05 (`Projects`), Phase 06 (`Education` & `Experience`), Phase 07 (`Certifications` & `Achievements`), and Phase 08 (`Contact` & `Resume`) remain disabled in `navigation.js` and unrendered in Phase 04.
- Live automated Chrome DevTools inspection requires enabling Chrome remote debugging (`chrome://inspect/#remote-debugging`).
