# Design Engineer Portfolio — CLAUDE.md

## Overview

Personal portfolio website for a **Design Engineer**. The site should feel like a product, not a gallery. Premium, modern, minimal — inspired by portfolios from Apple, Vercel, Linear, Stripe, and chiefpriest.design.

## Tech Stack

- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion
- **Fonts:** Instrument Sans (body), Libre Caslon Text (serif headings), Geist (fallback)
- **Media:** Next/Image, HTML5 video
- **Deployment:** Vercel

## Design System

### Colors
- Background: `#0a0a0a`
- Primary text: `#f5f5f5`
- Secondary text: `#a3a3a3`
- Quiet text and labels: `#8a8a8a` (darker greys fail contrast)
- Borders/strokes: `#1a1a1a` – `#222222`
- Accent: `#6aafff` (blue) — used sparingly for hover states, headings, dots, and interactive highlights
- Selection: `#6aafff30` background

### Typography
- Body font: Instrument Sans (`--font-instrument-sans`)
- Serif headings: Libre Caslon Text (`--font-serif`) — used for hero heading and about statement
- Hero headings: serif, very large, bold, tight tracking, blue accent dot
- Section labels: small, uppercase, wide tracking, muted color (`#555`)
- About category headings: small, uppercase, blue accent (`#6aafff`)
- Body: readable but understated, `#ccc` or `#888`
- Whitespace is a design feature — generous spacing between sections

### Motion
- Subtle fade-in on scroll (`opacity` + `y` translate)
- Smooth ease curves: `[0.16, 1, 0.3, 1]` for entrances, `[0.25, 0.1, 0.25, 1]` for general transitions
- Small hover transitions (scale, color)
- `viewport: { once: true }` — animate only on first appearance
- No exaggerated effects or distracting motion
- Exception: hero carousel has a subtle bounce entrance (scale up + overshoot y) to draw attention
- Hero carousel auto-advances every 4 seconds

## Project Structure

```
/app
  layout.tsx          — Root layout, fonts (Instrument Sans, Libre Caslon, Geist), metadata
  globals.css         — Tailwind v4 imports, CSS variables (--accent), selection styles
  page.tsx            — Home: Hero → Projects → More interface work → About → Contact
  /projects/[slug]
    page.tsx          — Dynamic project detail pages (serif headings, blue accents)
  /work/[category]
    page.tsx          — Every project in one category
/components
  navbar.tsx          — Fixed nav, "kante.design" logo, smooth scroll, bottom border stroke
  hero-carousel.tsx   — Swipeable auto-advancing media carousel with blue active dot
  project-card.tsx    — SVG-masked visual card with hover zoom + blue accent line
  section-wrapper.tsx — Reusable fade-in-on-scroll wrapper
  marquee.tsx         — Infinite horizontal conveyor belt of design screen placeholders
  /case-study         — figure, zoom-image, clip, light-switch (project page media)
  footer.tsx          — Minimal footer with social links, blue hover accents
/data
  projects.ts         — Project data array + TypeScript interface
  site.ts             — Name, email, resume, social links, About topics (empty values are hidden)
/public
  /projects           — Project images (add here)
```

## Layout

Single page with dynamic project pages.

### Sections (home)
1. **Hero** — name and role (serif), one supporting line, "See my work" and "Get in touch". Short enough that the first project shows on load.
2. **Work** — one section per category (e-commerce stores, products, websites, tools), each title linking to `/work/[category]`. One project fills the row, two sit side by side, and the rest are listed as text rows under them. Set `category` on each project; a category stays hidden until it has one. Every card shows title, summary, then role and year.
3. **More interface work** — scrolling strip. Pauses on hover and focus, still with reduced motion.
4. **About** — serif statement, short paragraph, then rows about life outside work (videos, streaming, tennis) from `topics` in `data/site.ts`. Rows with a clip switch one shared frame on hover or tap (4:5 on phones, full height of the text column on desktop). Design and Code skills below.
5. **Contact** — footer with email, profile links and resume from `data/site.ts`.

### Project pages (case studies)
- Server component. All content comes from `data/projects.ts`
- Nav with "kante.world" and a link back to the project's category
- Project name, story-led serif headline, short intro, then the hero
- Facts row: role, year, made with, status
- Sections: a heading that makes a point on the left, plain text on the right, full-width media below with a caption
- Media types: `image` (opens full screen), `video` (play and pause, waits under reduced motion), `row`, `phones` (a phone clip on a plain color, with optional stills), `switch` (fades between two aligned screenshots, used by Moth)
- Footer links to the next project, with its picture
- Only publish facts that can be backed up. Open questions live in `../case-study-review/`, never on the site

## Code Standards

- Modular components, readable naming, clean folder structure
- No unnecessary abstractions or over-engineering
- No complex state management
- Keep bundle size small — avoid heavy libraries
- Use Next/Image for images, lazy load media
- All components that use Framer Motion or browser APIs must be `"use client"`

## Key Conventions

- Section headings (home): `text-xl font-semibold tracking-tight text-[#f5f5f5]`, sentence case
- Category headings (about): `text-sm font-semibold uppercase tracking-widest text-[#6aafff]`
- Tech/skill pills: `rounded-full border border-[#222] px-3 py-1 text-xs text-[#666]` with blue hover
- Nav has `border-b border-[#1a1a1a]` bottom stroke with `bg-[#0a0a0a]/80 backdrop-blur-md`
- Hover accent color: `text-[#6aafff]` or `border-[#6aafff30]`
- Project cards use CSS `clipPath` polygon masks for non-rectangular shapes
- Project data lives in `/data/projects.ts` — edit there to add/remove projects
- Contact details and social links in `/data/site.ts`
- Nav logo "kante.world" in Instrument Sans

## Design Inspiration

Referenced from chiefpriest.design:
- Mixed typography (serif + sans-serif for visual contrast)
- SVG-masked/shaped project images
- Subtle accent color used sparingly
- Bolder hero typography (weight 700+)
- Narrative about section (storytelling over bullet points)

## Guiding Principle

The interface should disappear and let the work speak. Design and code are one unified discipline. Every element should feel intentional.
