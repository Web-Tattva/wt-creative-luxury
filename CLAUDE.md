# wt-creative-luxury: Creative Portfolio & Agencies, "Minimal Luxury"

A Web Tattva **foundation template**, created from [wt-base](https://github.com/Web-Tattva/wt-base). It covers the "Creative Portfolio & Agencies" family in the **Minimal Luxury** style: serif headings, a muted ivory palette, generous whitespace, very large photography, and slow, soft transitions.

Signature moment: a calm luxury portfolio with large imagery and slow transitions (a full-bleed hero slideshow that cross-fades every few seconds with a slow drift, soft fade-ins on scroll, and gentle page fades).

The demo is a fictional interior design studio ("Ivory & Oak Studio", Koregaon Park, Pune, INR pricing). Client sites and other creative niches are made by editing only `content/*.json`, `data/*.json`, `public/images/`, and theme tokens.

Frontend only. Forms are UI-only with mock responses (see `src/lib/forms.ts`). A backend will replace the data layer later.

Also read `AGENTS.md`: this project uses Next.js 16, which differs from older Next.js. Check `node_modules/next/dist/docs/` before using an API you are unsure of.

## Niches this template suits

Any portfolio-led practice where photography, calm presentation and a project brief matter more than loud graphics:

- **Architecture & spatial:** Interior designers, architects, landscape architects, landscaping services, modular kitchen designers, swimming pool contractors, lighting companies.
- **Weddings & events:** Wedding planners, wedding decorators, wedding photographers, wedding cinematographers, event management companies, corporate event organisers.
- **Fashion, beauty & art:** Fashion designers, bridal studios, makeup artists, embroidery services, tattoo studios, art galleries, celebrity and artist management.
- **Studios & agencies (premium positioning):** Photography studios, video production companies, animation studios, branding studios, graphic design studios, packaging designers, advertising agencies, digital marketing agencies, social media agencies, SEO agencies, web development agencies, app development companies.

For loud, type-led agencies prefer `wt-creative-editorial`; for scroll-driven showcases prefer `wt-creative-horizontal`.

## Stack

Next.js 16 (App Router, static export) · React 19 · TypeScript strict · Tailwind CSS 4 · shadcn/ui (Radix) · next/font · zod 4 · react-hook-form · Motion (`motion/mini`, soft fades) · Lenis (smooth scroll) · pnpm.

## Rules (do not break these)

1. **No business text inside components.** Every word a visitor can read comes from JSON:
   - `content/site.json`: business info, contact, nav, footer, SEO, compliance flags, feature flags, theme preset, section copy (`blocks`), page copy and section order (`pages`), and UI microcopy (`ui`).
   - `content/legal.json`: legal page templates with `{{placeholders}}`.
   - `data/*.json`: lists (see "JSON files to edit" below).
   - If you need a new string, add it to the JSON **and** to the zod schema in `src/lib/schema.ts`, then pass it in as a prop.
2. **All data access goes through `src/lib/data.ts`.** Pages and components never import JSON files and never `fetch` content. `data.ts` is server-only. Form submission is `submitForm({ kind, input }, endpoint)` in the client-safe `src/lib/forms.ts`. Keep these functions async with stable return types.
3. **Every content file has a strict zod schema** in `src/lib/schema.ts`. Unknown keys are errors. `pnpm validate` must pass.
4. **Keep the template generic within its family.** Nothing interior-design-specific in components: studio copy exists only in the JSON and images.
5. **Visual values live in `src/theme/tokens.ts`** (colours, presets, radius, shadow, spacing, motion) and `src/theme/fonts.ts`. Do not hard-code colours in components; use the Tailwind utilities mapped in `src/app/globals.css`.
6. **Static-export safe.** No cookies/headers/request-time APIs, no server actions, no API routes, no `next.config` redirects/rewrites/headers. Every dynamic route has `generateStaticParams` and `dynamicParams = false`. Metadata routes use `export const dynamic = "force-static"`.
7. **Performance budget.** Lighthouse mobile performance 85+ (90+ with `features.lite`):
   - Heavy effects (hero slideshow, custom cursor, smooth scroll, reveal fades) go through `<HeavyEffect>` (`src/components/motion/heavy-effect.tsx`) or honour `features.lite` and `prefers-reduced-motion`.
   - The first hero slide is a plain `next/image` with `preload` and is never replaced: later slides fade in on top of it. Keep it that way so the LCP element never changes.
   - Never put `<Reveal>` on above-the-fold content.
   - No `backdrop-blur` on fixed/sticky elements.
   - Images are WebP (`pnpm images`, ≤ ~200 KB each, covers ideally ≤ ~80 KB). Third-party embeds (Google Map, YouTube) load on click.
8. **Accessibility.** One `<h1>` per page (`HeroSection`, `PageHeader`, `CaseHeroSection`, `ServiceDetailSection`, or `JournalArticleSection`). Interactive elements are at least 40px tall. External links include `ui.externalLinkSuffix`. `<dl>` contains only `div > dt + dd`. The hero slideshow has a pause/play button (WCAG 2.2.2) and pauses when the tab is hidden.
9. **Honest content.** Placeholder work, clients, testimonials, team, and stats carry `"sample": true` and show a visible "Sample" badge. `pnpm validate` blocks a live site (`demoBadge.enabled: false`) that still has sample items, `example.com` addresses, or the sample phone number.

## Switching the colour preset and font pairing

- **Colour:** `content/site.json` → `theme.colorPreset`:
  - `"sandstone"` (default): warm bronze on ivory. Interiors, architects, kitchens, galleries.
  - `"sage"`: muted botanical green. Landscape, pools, wedding decor, wellness-led studios.
  - `"mauve"`: dusky rose-mauve. Bridal, makeup, fashion, embroidery, photography.
  Presets live in `COLOR_PRESETS` in `src/theme/tokens.ts` and `COLOR_PRESET_NAMES` in `src/theme/presets.ts`. `features.themeToggle` adds a light/dark switch.
- **Fonts:** change the one import in `src/theme/fonts.ts`:
  - `./font-pairings/classic` (default): Cormorant Garamond headings + Jost body (interiors, architecture, weddings, galleries).
  - `./font-pairings/contemporary`: Bodoni Moda headings + Manrope body (fashion, bridal, beauty, photography, premium agencies).
  (It is an import rather than a `site.json` value so `next/font` only preloads the active pairing.)

## Motion

- **Soft fades:** `<Reveal>` (server component) only marks elements with `data-reveal`; one client `RevealController` (`src/components/motion/reveal-controller.tsx`) fades them in with `animate()` from `motion/mini` (WAAPI, ~2.5 KB) when they enter the viewport. Content is visible without JS, in `lite`, and with reduced motion.
- **Page fades:** `src/app/template.tsx` wraps pages in `PageFade`, which fades only on client-side navigation (never on first load).
- **Smooth scroll:** Lenis (`features.smoothScroll`), off in `lite` and reduced motion.
- **Hero slideshow:** `HeroSlideshow` (`src/components/motion/effects/hero-slideshow.tsx`), loaded through `<HeavyEffect name="heroSlideshow">` when idle; interval is `pages.home.hero.slideSeconds`.
- Durations are deliberately slow (motion tokens in `tokens.ts`, 900 ms base; hover zoom 1.6 s; cross-fade 2.4 s). Keep new motion in that range.

## Sections

Every section is a component in `src/components/sections/` that takes data and copy as props. Each page lists its sections, in order, in `content/site.json` → `pages.<page>.sections`. `SectionList` (`src/components/sections/registry.tsx`) renders them and alternates default/surface backgrounds by position.

All sections accept `SectionBaseProps`: `tone?: "default" | "surface"` and `id: string`.

### Shared sections (allowed on every page)

| Key | Component | Props (besides tone, id) | Data |
| --- | --- | --- | --- |
| `marquee` | `MarqueeSection` | `items` | `site.json` → `blocks.marquee.items` (slow CSS marquee) |
| `work` | `WorkSection` | `copy?`, `items`, `ui`, `showFilters?`, `viewAll?` | `data/work.json` (featured) |
| `services` | `ServicesSection` | `copy`, `services`, `learnMoreLabel`, `viewAll?` | `data/services.json` |
| `process` | `ProcessSection` | `copy`, `steps` | `data/process.json` (process timeline) |
| `stats` | `StatsSection` | `copy`, `stats`, `sampleLabel` | `data/stats.json` |
| `clients` | `ClientsSection` | `copy`, `clients`, `sampleLabel`, `viewAll?` | `data/clients.json` (client marquee) |
| `testimonials` | `TestimonialsSection` | `copy?`, `reviews`, `sampleLabel`, `limit?`, `viewAll?`, `serviceNames?` | `data/testimonials.json` |
| `journal` | `JournalSection` | `copy`, `posts`, `ui`, `viewAll?` | `data/journal.json` (featured) |
| `faq` | `FaqSection` | `copy?`, `faqs`, `limit?`, `viewAll?` | `data/faqs.json` |
| `team` | `TeamSection` | `copy`, `team`, `sampleLabel` | `data/team.json` |
| `cta` | `CtaSection` | `copy`, `externalLabel` | `site.json` → `blocks.cta` |

### Page-only sections

| Page (`pages.…`) | Keys | Component |
| --- | --- | --- |
| `home` | `hero`, `showreel` | `HeroSection` (`hero` copy incl. `slides` 1–5 and `slideSeconds`, `ui`); `ShowreelSection` (`showreel` = `hero.showreel`, `videoId` = `youtube.featuredVideoId`, `ui`) |
| `work` | `workGrid` | `WorkSection` with `showFilters` (all projects) |
| `caseStudy` | `caseHero`, `caseBrief`, `caseProcess`, `caseGallery`, `caseResults` | `CaseHeroSection`, `CaseBriefSection`, `CaseProcessSection`, `CaseGallerySection` (with `ImageLightbox`), `CaseResultsSection` |
| `services.detail` | `serviceDetail` | `ServiceDetailSection` (`service`, `detailCopy`, `ui`) |
| `about` | `story`, `values` | `StorySection` (`story`), `ValuesSection` (`values`) |
| `clients` | `clientWall` | `ClientWallSection` (`title`, `subtitle`, `clients`, `sampleLabel`) |
| `testimonials` | `reviewSummary`, `reviewList` | `ReviewSummarySection`, `TestimonialsSection` |
| `journal` | `journalGrid` | `JournalGridSection` (`posts`, `ui`) |
| `journal.article` | `articleBody`, `relatedArticles` | `JournalArticleSection`, `RelatedArticlesSection` |
| `startProject` | `projectBrief` | `BriefSection` (`copy`, `briefCopy`, `formCopy`, `services`, `privacy`, `endpoint`) |
| `faq` | `faqList` | `FaqSection` (all FAQs) |
| `contact` | `contactMain`, `map` | `ContactMainSection` (`site`, `services`, `privacyHref`), `MapSection` (`copy`, `site`) |

### Family UI blocks

| Component | What it does |
| --- | --- |
| `HeroSlideshow` (`motion/effects/`) | Slow cross-fading full-bleed slideshow with drift, caption, counter and pause/play; static first slide in `lite` / reduced motion |
| `VideoLightbox` (`features/`) | Accessible modal video player for the showreel (YouTube loads on click, focus trap, Esc to close) |
| `ImageLightbox` (`features/`) | Case-study gallery in natural ratios plus fullscreen lightbox with prev/next & keyboard navigation |
| `WorkFilterGrid` (`features/`) | Filterable project grid (text tabs, staggered columns) with hover previews: slow zoom, veil, first metric and summary |
| `ClientMarquee` (`features/`) | Slow infinite client name marquee (CSS; static wrap in `lite` / reduced motion) |
| `ProcessSection` (`sections/`) | Vertical rail process timeline |
| `CustomCursor` (`features/`) | Optional soft lerped disc cursor (`features.customCursor`, pointer-fine devices only, off in `lite`) |
| `ProjectBriefForm` (`features/`) | Multi-select project brief builder with mock reference ID |

## Pages and routes

`/` · `/work/` · `/work/<slug>/` · `/services/` · `/services/<slug>/` · `/about/` · `/clients/` · `/testimonials/` · `/journal/` · `/journal/<slug>/` · `/start-a-project/` · `/faq/` · `/contact/` · `/legal/<slug>/` · `404`

## JSON files to edit when adapting to a new niche

| File | What to change |
| --- | --- |
| `content/site.json` | `business`, `contact`, `nav`, `footer`, `seo`, `theme.colorPreset`, `features`, `compliance`, `blocks` (marquee + section headings), `pages` (copy + section order; `pages.home.hero.slides`, `slideSeconds`, `showreel`), `ui` (brief budgets/timelines, form labels, slideshow/cursor/lightbox/work labels) |
| `content/legal.json` | Review privacy & terms wording for the niche |
| `data/work.json` | Projects: slug, client, year, category, cover, metrics, brief, processSteps, gallery, results, services, `sample` |
| `data/services.json` | Services: slug, title, summary, description, icon, features, INR price, featured |
| `data/clients.json` | Client roster: name, sector, city, featured, `sample` |
| `data/process.json` | 4-stage process timeline |
| `data/stats.json` | Headline studio numbers (`sample`) |
| `data/team.json` | Principals / studio team (`sample`) |
| `data/testimonials.json` | Client reviews with service & work slugs (`sample`) |
| `data/journal.json` | Journal articles: slug, category, author, cover, body blocks, tags |
| `data/faqs.json` | FAQs with optional `services` tags |
| `public/images/`, `src/app/icon.svg` | Hero slides, studio photo, project covers & galleries, journal covers, team images (WebP). See `images.md` for sizes and a prompt per image, and `docs/CREDITS.md` for sources |
| `src/theme/tokens.ts`, `src/theme/fonts.ts` | Only if the 3 colour presets and 2 font pairings are not enough |

## Commands

```bash
pnpm dev          # local dev server
pnpm validate     # validate all content (runs before build)
pnpm check        # validate + lint + typecheck
pnpm build        # validate + static export to out/
pnpm preview      # serve out/ locally (after build)
pnpm images       # convert public/images/*.jpg|png to optimised WebP
```
