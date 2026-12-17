# GOWTHAM. — Crimson Noir Portfolio (Phase 02)

A custom-engineered, cinematic personal portfolio built around the **Crimson Noir** visual identity.  
**Current Milestone:** Phase 02 — Cinematic Homepage & Interactive 3D Experience (Phase 01 Design System & Foundation preserved).

> **Scope Notice:** Phase 02 delivers the cinematic preloader, responsive navigation, asymmetrical homepage hero, kinetic typography, interactive Three.js sculpture, pointer interactions, and minimal transition threshold (`02 — NEXT CHAPTER`). Personal sections (`About`, `Skills`, `Projects`, `Experience`, `Certifications`, `Contact`) belong to Phase 03+ after manual approval.

---

## Technology Stack

- **Framework & Build:** React 19, Vite, JavaScript (ES Modules)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) + CSS Custom Properties (`tokens.css`, `globals.css`, `homepage.css`)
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

> **Dev-only Design System Reference:** While running `npm run dev`, append `?preview=design-system` to view the Phase 01 `DesignSystemPreview` tokens page. Production builds omit it from the default public homepage.

---

## Folder Architecture

```text
Gowtham-Portfolio
├── public
│   ├── documents / fonts / images / models / textures
│   └── favicon.svg
├── src
│   ├── assets
│   ├── components
│   │   ├── animations    # CinematicPreloader, KineticText, MagneticButton, Reveal, ScrollIndicator
│   │   ├── common        # Button, Monogram, SectionHeading, SurfaceCard, Typography
│   │   ├── layout        # AmbientBackdrop, Container, MobileMenu, Navbar, SectionWrapper
│   │   └── three         # CrimsonSculpture, HeroScene, SceneBoundary, SceneFallback, SceneLighting
│   ├── config            # animation.js, navigation.js, theme.js
│   ├── context           # motion-context.js, MotionContext.jsx
│   ├── data              # designSystem.js, portfolioData.js
│   ├── hooks             # useHeroAnimation, useInViewport, useMediaQuery, useMotion, usePageVisibility, usePointerPosition, useReducedMotion
│   ├── sections          # HeroSection, SectionTransition, DesignSystemPreview (dev-only)
│   ├── styles            # tokens.css, globals.css, homepage.css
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

## Phase 02 Architecture Summary

### 1. Homepage Composition (`HeroSection.jsx` & `SectionTransition.jsx`)
- **Asymmetrical Editorial Layout:** Uses `100svh` (with `100vh` fallback) pairing left-aligned editorial typography (`01 — THE INTRODUCTION`, `THE PERSONAL PORTFOLIO OF`, oversized kinetic `GOWTHAM.`, tagline, description, magnetic CTA, and scroll indicator) with a right/overlapping Three.js sculpture stage.
- **Minimal Transition Area (`#next-chapter`):** Neutral `02 — NEXT CHAPTER` threshold section providing a valid Lenis scroll target and pacing bridge for Phase 03 (`About`) without fabricating personal details.

### 2. Preloader Architecture (`CinematicPreloader.jsx`)
- Plays a ~1.4s GSAP curtain sequence on the first visit of each browser session (`sessionStorage` key `gowtham_crimson_noir_intro_seen`).
- Reveals the `G.` monogram, `CRIMSON NOIR` metadata, sequence progress counter (`SEQ 000%–100%`), and cherry-red progress hairline before sweeping upward.
- Includes a keyboard-accessible **Skip Intro** button, `Escape` key handler, failsafe 2.6s timeout, React StrictMode cleanup safety, and immediate bypass under `prefers-reduced-motion`.

### 3. GSAP Timeline & ScrollTrigger (`useHeroAnimation.js`)
- Coordinates masked character-by-character vertical reveal (`KineticText`), subtle letter-spacing contraction, sculpture scale/opacity entry, supporting copy, and CTA choreography once the preloader begins lifting.
- **Reversible Scroll Exit:** Scrubbed ScrollTrigger translates hero content and adjusts a shared `scrollProgressRef` read by Three.js `useFrame` (no pinning, no scroll hijacking).

### 4. Navigation (`Navbar.jsx`, `MobileMenu.jsx`, `config/navigation.js`)
- **Desktop:** Transparent-to-obsidian scroll transition, `G.` monogram, active section tracking via `IntersectionObserver`, animated cherry-red underline, and Lenis smooth scrolling. Only implemented destinations (`#hero`, `#next-chapter`) are active links; future chapters remain non-interactive configuration entries.
- **Mobile:** Full-screen animated overlay drawer with staggered GSAP reveals, oversized Space Grotesk links, upcoming chapter roadmap label, `Escape` key close, focus trapping/restoration, auto-close on resize to desktop, and guaranteed `body` + Lenis scroll-lock cleanup.

### 5. Three.js Sculpture, Materials & Lighting (`CrimsonSculpture.jsx`, `SceneLighting.jsx`, `HeroScene.jsx`)
- **Geometry:** Procedural `TorusKnotGeometry` (`2, 3`) paired with gunmetal (`#292929`) and cherry-red (`#D2042D`) architectural orbital rings plus an inner polished obsidian core sphere. Mobile viewports receive reduced segment density.
- **Material:** Dark cherry-red `MeshPhysicalMaterial` (`metalness: 0.9`, `roughness: 0.28`, `clearcoat: 0.72`) paired with a procedural `256x256` brushed-metal `CanvasTexture` roughness map. All geometries, materials, and textures are explicitly disposed on unmount.
- **Studio Lighting:** Self-contained `<Environment resolution={256} frames={1}>` with `<Lightformer>` studio panels (neutral key, `#D2042D` rim, `#FF3658` highlight strip, `#292929` fill) plus scene key/fill/rim lights—requiring zero external HDR downloads.

### 6. Pointer Interaction System (`usePointerPosition.js`, `MagneticButton.jsx`, `AmbientBackdrop.jsx`)
- Active **only** on `(hover: hover) and (pointer: fine)` devices when `prefers-reduced-motion` is off.
- Updates a stable ref (`pointerRef`) with zero React state rerenders per mousemove, driving damped sculpture orientation, subtle rim-light shift, a unified-ticker radial spotlight, and `gsap.quickTo` magnetic pull on the primary CTA. Resets cleanly to neutral on `mouseleave` / `blur`.

### 7. WebGL Fallback, Reduced Motion & Performance
- **WebGL Fallback (`SceneBoundary.jsx`, `SceneFallback.jsx`, `webgl.js`):** Lazy-loads `HeroScene` via `React.lazy` + `Suspense`, catches runtime errors and `webglcontextlost`, probes WebGL/software-renderer status, and renders a crisp Crimson Noir SVG + CSS sculptural study when 3D is unavailable.
- **Render Suspension:** `HeroScene` switches `frameloop` to `'demand'` when scrolled out of viewport (`useInViewport`), when the browser tab is hidden (`usePageVisibility`), or under `prefers-reduced-motion`. Pixel ratio is capped (`[1, 1.5]` mobile, `[1, 2]` desktop).
- **Reduced Motion:** Skips preloader, disables Lenis smooth wheel interpolation, disables magnetic/pointer parallax and ambient particles, and renders static typography and sculpture immediately.

---

## Phase 01 Design Tokens (Preserved)

- **Colour Distribution Target:** ~65% Jet Black (`#080808`, `#111111`) · ~25% Smoke & Neutrals (`#171717`, `#292929`, `#333333`, `#F5F5F5`, `#A1A1AA`) · ~10% Cherry Red Accents (`#D2042D`, `#90001F`, `#FF3658`).
- **Typography:** `Space Grotesk` (Display/Headings), `Manrope` (Body), `JetBrains Mono` (Technical/Editorial Labels).

---

## Manual Testing & Verification

1. Run `npm run lint` and `npm run build` to verify static checks and production bundling.
2. Run `npm run dev` and open `http://localhost:5173/`.
3. Verify first-visit preloader playback, **Skip Intro** / `Escape` dismissal, and `sessionStorage` bypass on reload.
4. Test desktop pointer response (spotlight, magnetic CTA, sculpture tilt + neutral return on mouseleave) and scroll transition to `#next-chapter`.
5. Resize through `320px`, `375px`, `390px`, `430px`, `768px`, `1024px`, `1280px`, `1440px`, and `1920px` and test the mobile drawer open/close/resize/Escape/focus restoration.
6. Test `prefers-reduced-motion: reduce`, keyboard-only `Tab` navigation, and WebGL-disabled fallback (`SceneFallback`).

---

## Known Limitations & Phase 03 Integration Points

- Personal details (`About`, `Skills`, `Projects`, `Experience`, `Certifications`, `Contact`) remain unimplemented by Phase 02 scope and are pre-registered in `src/config/navigation.js` (`enabled: false`) for Phase 03+.
- `#next-chapter` (`SectionTransition.jsx`) serves as the Phase 03 anchor point where the `About` chapter will attach after Phase 02 approval.
