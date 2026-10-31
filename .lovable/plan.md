# VOZLOOK STUDIOS — Premium Agency Website

A luxury, Awwwards-caliber multi-page site built on the existing TanStack Start + Tailwind v4 stack.

## Design system (src/styles.css)

Replace default tokens with the brand palette in oklch equivalents:
- `--background` #050505, `--surface` #101010, `--card` #171717
- `--primary` #7B2FF7 (violet), `--secondary` #00D9FF (cyan), `--accent` #FFD700 (gold)
- `--foreground` #FFFFFF, `--muted-foreground` #AAAAAA, `--border` rgba(255,255,255,.08)
- Gradients: `--gradient-aurora` (violet→cyan→gold radial), `--gradient-primary`
- Shadows: `--shadow-glow` (violet bloom), `--shadow-elegant`
- Fonts: Space Grotesk (display) + Inter (body), loaded via `<link>` in `__root.tsx` head
- Dark theme is the default — force `.dark` on `<html>` or simply make `:root` the dark palette
- Custom utilities: `.glass` (backdrop-blur surface), `.text-gradient`, `.aurora-bg`

## Routes (each with unique head() meta)

```
src/routes/
  __root.tsx         → fonts, Nav, Footer, dark shell, Outlet
  index.tsx          → Home (hero + trust + services preview + why + featured + CTA)
  about.tsx          → Studio story, values, team placeholder
  services.tsx       → All 8 services in detail
  portfolio.tsx      → 5 featured projects grid
  blog.tsx           → Article cards (3 sample posts)
  contact.tsx        → Start Project form + details
```

## Shared components (src/components/)

- `Navbar.tsx` — sticky, transparent → glass-blur on scroll, magnetic CTA "Start Project"
- `Footer.tsx` — logo, quick links, services, socials, email/phone, copyright
- `AuroraBackground.tsx` — CSS-only animated aurora blobs + floating particles
- `MagneticButton.tsx` — pointer-tracking button wrapper
- `AnimatedCounter.tsx` — Framer Motion in-view counter
- `ServiceCard.tsx`, `ProjectCard.tsx`, `SectionHeading.tsx`
- `Floating3D.tsx` — layered CSS geometric shapes with soft glows for hero right side

## Home sections

1. **Hero** — full dvh, aurora + particles, large display heading "VozLook Studios", subhead, description, two CTAs (Explore Portfolio → /portfolio, Book a Consultation → /contact), Floating3D visual right side, scroll indicator
2. **Trust** — 4 animated counters (11+ / 98% / 10+ / 5+)
3. **Services Preview** — 8 cards in responsive grid, hover lift + glow + animated arrow
4. **Why VozLook** — two-column comparison: Traditional Agencies vs VOZLOOK STUDIOS with check/x rows
5. **Featured Projects** — 5 large cards with category, description, "View Case Study"
6. **CTA banner** — "Let's Build Something Extraordinary" + Start Your Project button

## Animations (framer-motion)

`bun add framer-motion` — fade-in-on-scroll, scale hover, magnetic CTAs, counter tween, parallax hero translate, glass hover. Respect `prefers-reduced-motion`.

## Content

All copy hand-written per brief — no lorem ipsum. Projects: AI Medical Report Explainer, Luxury Restaurant Branding, Corporate Website, Photography Portfolio, Business Dashboard. Project visuals are CSS-composed gradient cards (no external image generation needed for v1) so the site ships fast and stays cohesive.

## Technical notes

- Add framer-motion dependency
- Fonts via Google Fonts `<link>` in `__root.tsx` head (NOT @import in CSS — Tailwind v4 constraint)
- Replace placeholder index page
- Every route gets unique `head()` with title, description, og:title, og:description
- Semantic HTML (`<main>`, `<nav>`, `<section>`, proper heading hierarchy), aria-labels on icon buttons, `h-dvh` not `h-screen`
- No business logic / backend — pure presentation site as briefed

## Out of scope (ask later if wanted)

- Working contact form submission (will render UI only; can wire to Lovable Cloud later)
- Individual case-study detail pages
- Real blog CMS
- Generated hero/project imagery (using CSS compositions for cohesion + speed)