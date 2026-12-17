# wt-creative-editorial

Web Tattva foundation template for the **Creative Portfolio & Agencies** family in the **Bold Editorial** style (demo: *Katha & Signal*, a digital marketing agency in Bengaluru with INR pricing).

- **Stack:** Next.js 16 (App Router, static export) · React 19 · TypeScript (strict) · Tailwind CSS 4 · shadcn/ui · next/font · zod · react-hook-form · GSAP · pnpm
- **Output:** static export (`out/`) that runs on Vercel or any static host.
- **Content:** all text and lists live in `content/*.json` and `data/*.json`, validated by zod. Components contain no business text.
- **Signature features:** oversized editorial display typography, infinite GSAP marquees, case-study metrics that scramble in on scroll (`ScrambleNumber`), filterable portfolio & journal grids, video showreel lightbox (`VideoLightbox`), fullscreen case-study gallery lightbox (`ImageLightbox`), multi-select project brief builder, 3 colour presets (`vermilion`, `cobalt`, `emerald`), 2 font pairings (`editorial`, `serif`), `features.lite` & `prefers-reduced-motion` fallbacks, and a demo badge.

Rules for working in this repo (for people and AI agents) are in [CLAUDE.md](CLAUDE.md). Media attributions are in [docs/CREDITS.md](docs/CREDITS.md).

## Screenshots

| Desktop (1440×900) | Mobile (360×800) | Work Filter Interaction |
| --- | --- | --- |
| ![Desktop](docs/screenshots/desktop.png) | ![Mobile](docs/screenshots/mobile.png) | ![Interaction](docs/screenshots/interaction.png) |

## Quick start

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000.

## Content files to edit

| File | What goes in it |
| --- | --- |
| `content/site.json` | Business info, contact, nav, footer, SEO, theme preset (`vermilion`/`cobalt`/`emerald`), feature flags, section headings (`blocks`), page copy & section order (`pages`), UI labels (`ui`) |
| `content/legal.json` | Privacy and terms templates (`{{placeholders}}` filled from `site.json`) |
| `data/work.json` | Case studies: slug, client, year, category, cover, metrics, brief, process steps, gallery, results, services |
| `data/services.json` | Capabilities & INR pricing (each gets `/services/<slug>/`) |
| `data/clients.json` | Client roster for marquee and `/clients/` wall (`sample: true` until real) |
| `data/process.json` | 4-stage agency process timeline |
| `data/stats.json` | Headline metrics band (`sample: true` until real) |
| `data/team.json` | Leadership bench (`sample: true` until real) |
| `data/testimonials.json` | Client reviews linked to services and case studies (`sample: true` until real) |
| `data/journal.json` | Editorial articles and playbooks (`/journal/` and `/journal/<slug>/`) |
| `data/faqs.json` | FAQs with optional `services` tags |
| `public/images/` | Local WebP assets (drop JPG/PNG and run `pnpm images`) |
| `src/theme/tokens.ts`, `src/theme/fonts.ts` | Colour presets (`vermilion`, `cobalt`, `emerald`) and font pairings (`editorial`, `serif`) |

## Commands

| Command | What it does |
| --- | --- |
| `pnpm dev` | Local dev server |
| `pnpm validate` | Validate all JSON content, slugs, routes, and images |
| `pnpm lint` | ESLint |
| `pnpm typecheck` | Generate route types + `tsc --noEmit` |
| `pnpm check` | `validate` + `lint` + `typecheck` |
| `pnpm build` | Validate, then static export to `out/` |
| `pnpm preview` | Serve `out/` locally after a build |
| `pnpm images` | Convert JPG/PNG in `public/images` to optimised WebP |
