# wt-creative-editorial: Creative Portfolio & Agencies, "Bold Editorial"

A Web Tattva **foundation template**, created from [wt-base](https://github.com/Web-Tattva/wt-base). It covers the "Creative Portfolio & Agencies" family in the **Bold Editorial** style: oversized display typography, crisp 1px rules, GSAP marquees, and case-study metrics that scramble in as they enter the viewport.

Signature moment: Oversized editorial type, infinite marquees, and case-study numbers that scramble in.

The demo is a fictional digital marketing agency ("Katha & Signal", Indiranagar, Bengaluru, INR pricing). Client sites and other creative niches are made by editing only `content/*.json`, `data/*.json`, `public/images/`, and theme tokens.

Frontend only. Forms are UI-only with mock responses (see `src/lib/forms.ts`). A backend will replace the data layer later.

Also read `AGENTS.md`: this project uses Next.js 16, which differs from older Next.js. Check `node_modules/next/dist/docs/` before using an API you are unsure of.

## Niches this template suits

Any portfolio-led studio, agency, or creative practice where visual craft, case studies, and a project brief matter:

- **Agencies & Studios:** Digital marketing agencies, advertising agencies, branding studios, graphic design studios, social media agencies, SEO agencies, web & app development agencies, packaging designers.
- **Production & Talent:** Photography studios, video production companies, animation studios, celebrity and artist management.
- **Architecture & Spatial:** Architects, interior designers, landscape architects, modular kitchen designers, swimming pool contractors.
- **Events, Weddings & Fashion:** Wedding planners, wedding decorators, wedding photographers, wedding cinematographers, event management companies, corporate event organisers, lighting companies, makeup artists, bridal studios, tattoo studios, fashion designers, embroidery services, art galleries.

## Stack

Next.js 16 (App Router, static export) · React 19 · TypeScript strict · Tailwind CSS 4 · shadcn/ui (Radix) · next/font · zod 4 · react-hook-form · GSAP (marquees & scramble numbers) · Lenis (optional) · pnpm.

## Rules (do not break these)

1. **No business text inside components.** Every word a visitor can read comes from JSON:
   - `content/site.json`: business info, contact, nav, footer, SEO, compliance flags, feature flags, theme preset, section copy (`blocks`), page copy and section order (`pages`), and UI microcopy (`ui`).
   - `content/legal.json`: legal page templates with `{{placeholders}}`.
   - `data/*.json`: lists (see "JSON files to edit" below).
   - If you need a new string, add it to the JSON **and** to the zod schema in `src/lib/schema.ts`, then pass it in as a prop.
2. **All data access goes through `src/lib/data.ts`.** Pages and components never import JSON files and never `fetch` content. `data.ts` is server-only. Form submission is `submitForm({ kind, input }, endpoint)` in the client-safe `src/lib/forms.ts`. Keep these functions async with stable return types.
3. **Every content file has a strict zod schema** in `src/lib/schema.ts`. Unknown keys are errors. `pnpm validate` must pass.
4. **Keep the template generic within its family.** Nothing digital-marketing-specific in components: agency copy exists only in the JSON and images.
5. **Visual values live in `src/theme/tokens.ts`** (colours, presets, radius, shadow, spacing) and `src/theme/fonts.ts`. Do not hard-code colours in components; use the Tailwind utilities mapped in `src/app/globals.css`.
6. **Static-export safe.** No cookies/headers/request-time APIs, no server actions, no API routes, no `next.config` redirects/rewrites/headers. Every dynamic route has `generateStaticParams` and `dynamicParams = false`. Metadata routes use `export const dynamic = "force-static"`.
7. **Performance budget.** Lighthouse mobile performance 85+ (90+ with `features.lite`):
   - Heavy effects (GSAP marquees, scramble numbers, custom cursor) go through `<HeavyEffect>` (`src/components/motion/heavy-effect.tsx`) or honour `features.lite` and `prefers-reduced-motion`.
   - Never put `<Reveal>` on above-the-fold content.
   - No `backdrop-blur` on fixed/sticky elements.
   - Images are WebP (`pnpm images`, ≤ ~200 KB each). Third-party embeds (Google Map, YouTube) load on click.
8. **Accessibility.** One `<h1>` per page (`HeroSection`, `PageHeader`, `CaseHeroSection`, `ServiceDetailSection`, or `JournalArticleSection`). Interactive elements are at least 40px tall. External links include `ui.externalLinkSuffix`. `<dl>` contains only `div > dt + dd`.
9. **Honest content.** Placeholder work, clients, testimonials, team, and stats carry `"sample": true` and show a visible "Sample" badge. `pnpm validate` blocks a live site (`demoBadge.enabled: false`) that still has sample items, `example.com` addresses, or the sample phone number.

## Switching the colour preset and font pairing

- **Colour:** `content/site.json` → `theme.colorPreset`:
  - `"vermilion"` (default): high-impact editorial vermilion accent for digital, advertising, and branding agencies.
  - `"cobalt"`: sharp electric cobalt for tech, web/app agencies, and architecture practices.
  - `"emerald"`: deep editorial emerald for interiors, landscaping, fashion, and hospitality creative studios.
  Presets live in `COLOR_PRESETS` in `src/theme/tokens.ts` and `COLOR_PRESET_NAMES` in `src/theme/presets.ts`.
- **Fonts:** change the one import in `src/theme/fonts.ts`:
  - `./font-pairings/editorial` (default): Syne headings + DM Sans body (digital agencies, branding, video, tech).
  - `./font-pairings/serif`: Playfair Display headings + Plus Jakarta Sans body (weddings, fashion, interiors, art galleries).
  (It is an import rather than a `site.json` value so `next/font` only preloads the active pairing.)

## Sections

Every section is a component in `src/components/sections/` that takes data and copy as props. Each page lists its sections, in order, in `content/site.json` → `pages.<page>.sections`. `SectionList` (`src/components/sections/registry.tsx`) renders them and alternates default/surface backgrounds by position.

All sections accept `SectionBaseProps`: `tone?: "default" | "surface"` and `id: string`.

### Shared sections (allowed on every page)

| Key | Component | Props (besides tone, id) | Data |
| --- | --- | --- | --- |
| `marquee` | `MarqueeSection` | `items` | `site.json` → `blocks.marquee.items` |
| `work` | `WorkSection` | `copy?`, `items`, `ui`, `showFilters?`, `viewAll?` | `data/work.json` (featured) |
| `services` | `ServicesSection` | `copy`, `services`, `learnMoreLabel`, `viewAll?` | `data/services.json` |
| `process` | `ProcessSection` | `copy`, `steps` | `data/process.json` |
| `stats` | `StatsSection` | `copy`, `stats`, `sampleLabel` | `data/stats.json` |
| `clients` | `ClientsSection` | `copy`, `clients`, `sampleLabel`, `viewAll?` | `data/clients.json` |
| `testimonials` | `TestimonialsSection` | `copy?`, `reviews`, `sampleLabel`, `limit?`, `viewAll?`, `serviceNames?` | `data/testimonials.json` |
| `journal` | `JournalSection` | `copy`, `posts`, `ui`, `viewAll?` | `data/journal.json` (featured) |
| `faq` | `FaqSection` | `copy?`, `faqs`, `limit?`, `viewAll?` | `data/faqs.json` |
| `team` | `TeamSection` | `copy`, `team`, `sampleLabel` | `data/team.json` |
| `cta` | `CtaSection` | `copy`, `externalLabel` | `site.json` → `blocks.cta` |

### Page-only sections

| Page (`pages.…`) | Keys | Component |
| --- | --- | --- |
| `home` | `hero` | `HeroSection`: `hero` copy, `youtube`, `ui` |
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

### Family UI blocks (`src/components/features/`)

| Component | What it does |
| --- | --- |
| `VideoLightbox` | Accessible modal video player for the Hero showreel (`YouTube` on click) |
| `ImageLightbox` | Fullscreen case-study gallery lightbox with prev/next & keyboard navigation |
| `WorkFilterGrid` | Filterable case-study grid with hover previews and scramble metrics |
| `ClientMarquee` | Infinite client/capability marquee (GSAP when active, static wrap in `lite` mode) |
| `ScrambleNumber` | Viewport-triggered number scramble animation (static text in `lite` / reduced-motion) |
| `CustomCursor` | Optional editorial hover cursor (`features.customCursor`, pointer-fine devices only) |
| `ProjectBriefForm` | Interactive multi-select project brief builder with mock reference ID |

## Pages and routes

`/` · `/work/` · `/work/<slug>/` · `/services/` · `/services/<slug>/` · `/about/` · `/clients/` · `/testimonials/` · `/journal/` · `/journal/<slug>/` · `/start-a-project/` · `/faq/` · `/contact/` · `/legal/<slug>/` · `404`

## JSON files to edit when adapting to a new niche

| File | What to change |
| --- | --- |
| `content/site.json` | `business`, `contact`, `nav`, `footer`, `seo`, `theme.colorPreset`, `features`, `compliance`, `blocks` (marquee + section headings), `pages` (copy + section order), `ui` (brief budgets/timelines, form labels, cursor/lightbox/work labels) |
| `content/legal.json` | Review privacy & terms wording for the niche |
| `data/work.json` | Case studies: slug, client, year, category, cover, metrics, brief, processSteps, gallery, results, services, `sample` |
| `data/services.json` | Services: slug, title, summary, description, icon, features, INR price, featured |
| `data/clients.json` | Client roster: name, sector, city, featured, `sample` |
| `data/process.json` | 4-stage agency process timeline |
| `data/stats.json` | Headline agency metrics (`sample`) |
| `data/team.json` | Leadership / studio bench (`sample`) |
| `data/testimonials.json` | Client reviews with service & work slugs (`sample`) |
| `data/journal.json` | Editorial articles: slug, category, author, cover, body blocks, tags |
| `data/faqs.json` | FAQs with optional `services` tags |
| `public/images/`, `src/app/icon.svg` | Showreel poster, studio photo, work covers, journal covers, team portraits (WebP, ≤ ~200 KB) |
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
