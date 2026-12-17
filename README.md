# wt-creative-luxury

Web Tattva foundation template for the **Creative Portfolio & Agencies** family in the **Minimal Luxury** style (demo: *Ivory & Oak Studio*, an interior design studio in Pune with INR pricing).

- **Stack:** Next.js 16 (App Router, static export) · React 19 · TypeScript (strict) · Tailwind CSS 4 · shadcn/ui · next/font · zod · react-hook-form · Motion (`motion/mini`) · Lenis · pnpm
- **Output:** static export (`out/`) that runs on Vercel or any static host.
- **Content:** all text and lists live in `content/*.json` and `data/*.json`, validated by zod. Components contain no business text.
- **Signature:** a calm luxury portfolio with large imagery and slow transitions: full-bleed hero slideshow with slow cross-fades and drift (pause/play, static in lite mode), soft scroll fade-ins, gentle page fades, Lenis smooth scroll, serif headings on a muted ivory palette.
- **Family blocks:** showreel video lightbox, case-study gallery with fullscreen image lightbox, filterable work grid with hover previews, slow client marquee, process timeline, optional soft custom cursor, multi-select project brief form.
- **Theming:** 3 colour presets (`sandstone`, `sage`, `mauve`), 2 font pairings (`classic`: Cormorant Garamond + Jost, `contemporary`: Bodoni Moda + Manrope), light/dark toggle, `features.lite` and `prefers-reduced-motion` fallbacks, demo badge.

Rules for working in this repo (for people and AI agents) are in [CLAUDE.md](CLAUDE.md). Media attributions are in [docs/CREDITS.md](docs/CREDITS.md); a regeneration prompt for every image is in [images.md](images.md).

## Screenshots

| Desktop (1440×900) | Mobile (360×800) | Work grid: filter + hover preview |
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
| `content/site.json` | Business info, contact, nav, footer, SEO, theme preset (`sandstone`/`sage`/`mauve`), feature flags, section headings (`blocks`), page copy & section order (`pages`, incl. hero slides and showreel), UI labels (`ui`) |
| `content/legal.json` | Privacy and terms templates (`{{placeholders}}` filled from `site.json`) |
| `data/work.json` | Projects: slug, client, year, category, cover, metrics, brief, process steps, gallery, results, services |
| `data/services.json` | Services & INR pricing (each gets `/services/<slug>/`) |
| `data/clients.json` | Client roster for the marquee and `/clients/` (`sample: true` until real) |
| `data/process.json` | 4-stage process timeline |
| `data/stats.json` | Headline numbers band (`sample: true` until real) |
| `data/team.json` | Studio team (`sample: true` until real) |
| `data/testimonials.json` | Client reviews linked to services and projects (`sample: true` until real) |
| `data/journal.json` | Journal articles (`/journal/` and `/journal/<slug>/`) |
| `data/faqs.json` | FAQs with optional `services` tags |
| `public/images/` | Local WebP assets (drop JPG/PNG and run `pnpm images`) |
| `src/theme/tokens.ts`, `src/theme/fonts.ts` | Colour presets and font pairings |

## Lighthouse (mobile, `out/` served locally)

Measured with Lighthouse 12 on a heavily loaded build machine (other builds running in parallel; a reference template documented at 84–88 scored 63 under the same load), so expect higher numbers on a quiet machine or on Vercel.

| Page | Performance | Accessibility | Best practices |
| --- | --- | --- | --- |
| `/` | 81–84 | 96 | 100 |
| `/` with `features.lite` | 79 | – | – |
| `/work/` | 85 | 98 | 100 |
| `/about/` | 89 | 96 | 100 |

CLS is 0 on every page; TBT 130–340 ms. SEO is lower only because the demo is `noindex`.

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
