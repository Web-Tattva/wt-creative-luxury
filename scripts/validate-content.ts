/**
 * pnpm validate
 *
 * Validates content/*.json and data/*.json against the zod schemas in src/lib/schema.ts,
 * then runs cross-file checks. Exits with code 1 on any error. Runs before every build.
 *
 * "Live mode" = demoBadge.enabled is false (a real client site). Live mode adds checks
 * that block shipping placeholder content (sample reviews, example.com, ...).
 */
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { z } from "zod";

import { journalPath, servicePath, STATIC_ROUTES, workPath } from "../src/lib/routes";
import {
  clientsSchema,
  faqsSchema,
  journalSchema,
  legalSchema,
  processSchema,
  servicesSchema,
  siteSchema,
  statsSchema,
  teamSchema,
  testimonialsSchema,
  workSchema,
  type ImageData,
} from "../src/lib/schema";
import { fillTemplate } from "../src/lib/template";

const root = process.cwd();
const errors: string[] = [];
const warnings: string[] = [];

function load<T extends z.ZodType>(file: string, schema: T): z.output<T> | undefined {
  const path = join(root, file);
  if (!existsSync(path)) {
    errors.push(`${file}: file is missing`);
    return undefined;
  }
  let json: unknown;
  try {
    json = JSON.parse(readFileSync(path, "utf8"));
  } catch (error) {
    errors.push(`${file}: invalid JSON: ${(error as Error).message}`);
    return undefined;
  }
  const result = schema.safeParse(json);
  if (!result.success) {
    errors.push(`${file}:\n${z.prettifyError(result.error)}`);
    return undefined;
  }
  return result.data;
}

const site = load("content/site.json", siteSchema);
const legal = load("content/legal.json", legalSchema);
const services = load("data/services.json", servicesSchema);
const work = load("data/work.json", workSchema);
const clients = load("data/clients.json", clientsSchema);
const team = load("data/team.json", teamSchema);
const testimonials = load("data/testimonials.json", testimonialsSchema);
const journal = load("data/journal.json", journalSchema);
const processSteps = load("data/process.json", processSchema);
const faqs = load("data/faqs.json", faqsSchema);
const stats = load("data/stats.json", statsSchema);

function duplicates(values: string[]): string[] {
  return [...new Set(values.filter((v, i) => values.indexOf(v) !== i))];
}

function checkImage(file: string, image: ImageData | undefined) {
  if (!image || !image.src.startsWith("/")) return;
  if (!existsSync(join(root, "public", image.src))) {
    errors.push(`${file}: image not found in /public: ${image.src}`);
  }
}

if (
  site &&
  legal &&
  services &&
  work &&
  clients &&
  team &&
  testimonials &&
  journal &&
  processSteps &&
  faqs &&
  stats
) {
  const live = !site.demoBadge.enabled;

  // Slugs and uniqueness
  for (const slug of duplicates(services.map((s) => s.slug))) {
    errors.push(`data/services.json: duplicate slug "${slug}"`);
  }
  for (const slug of duplicates(work.map((w) => w.slug))) {
    errors.push(`data/work.json: duplicate slug "${slug}"`);
  }
  for (const slug of duplicates(journal.map((p) => p.slug))) {
    errors.push(`data/journal.json: duplicate slug "${slug}"`);
  }
  for (const slug of duplicates(legal.pages.map((p) => p.slug))) {
    errors.push(`content/legal.json: duplicate slug "${slug}"`);
  }
  for (const q of duplicates(faqs.map((f) => f.question))) {
    errors.push(`data/faqs.json: duplicate question "${q}"`);
  }

  // Cross-file slug references
  const serviceSlugs = new Set(services.map((s) => s.slug));
  const workSlugs = new Set(work.map((w) => w.slug));
  for (const w of work) {
    for (const s of w.services) {
      if (!serviceSlugs.has(s)) {
        errors.push(`data/work.json (${w.slug}): unknown service slug "${s}"`);
      }
    }
  }
  for (const t of testimonials) {
    if (t.service && !serviceSlugs.has(t.service)) {
      errors.push(`data/testimonials.json (${t.name}): unknown service slug "${t.service}"`);
    }
    if (t.work && !workSlugs.has(t.work)) {
      errors.push(`data/testimonials.json (${t.name}): unknown work slug "${t.work}"`);
    }
  }
  for (const f of faqs) {
    for (const s of f.services ?? []) {
      if (!serviceSlugs.has(s)) {
        errors.push(`data/faqs.json ("${f.question}"): unknown service slug "${s}"`);
      }
    }
  }

  // Internal links must point at real pages
  const enabledLegal = legal.pages.filter((p) => site.compliance.legalPages[p.key]);
  const knownRoutes = new Set<string>([
    ...STATIC_ROUTES,
    ...services.map((s) => servicePath(s.slug)),
    ...work.map((w) => workPath(w.slug)),
    ...journal.map((p) => journalPath(p.slug)),
    ...enabledLegal.map((p) => `/legal/${p.slug}`),
  ]);
  const normalize = (href: string) => {
    const path = href.split(/[?#]/)[0] ?? "/";
    return path === "/" ? "/" : path.replace(/\/+$/, "");
  };
  const links = [
    ...site.nav.main.map((l) => ["nav.main", l.href] as const),
    ["nav.cta", site.nav.cta.href] as const,
    ...site.footer.columns.flatMap((c) =>
      c.links.map((l) => [`footer.columns "${c.title}"`, l.href] as const),
    ),
    ["pages.home.hero.primaryCta", site.pages.home.hero.primaryCta.href] as const,
    ...(site.pages.home.hero.secondaryCta
      ? [["pages.home.hero.secondaryCta", site.pages.home.hero.secondaryCta.href] as const]
      : []),
    ["blocks.cta.primary", site.blocks.cta.primary.href] as const,
    ...(site.blocks.cta.secondary
      ? [["blocks.cta.secondary", site.blocks.cta.secondary.href] as const]
      : []),
  ];
  for (const [where, href] of links) {
    if (href.startsWith("/") && !knownRoutes.has(normalize(href))) {
      errors.push(
        `content/site.json ${where}: "${href}" is not a page. Known pages: ${[...knownRoutes].join(", ")} (add new pages to src/lib/routes.ts)`,
      );
    }
  }

  // Legal placeholders must all resolve
  const a = site.contact.address;
  const vars: Record<string, string> = {
    url: site.url,
    year: "2000",
    name: site.business.name,
    "business.name": site.business.name,
    "business.legalName": site.business.legalName,
    "contact.email": site.contact.email,
    "contact.phone": site.contact.phone,
    address: [a.street, a.locality, a.city].join(", "),
    "compliance.jurisdiction": site.compliance.jurisdiction,
    "grievance.name": "x",
    "grievance.email": "x",
  };
  for (const page of legal.pages) {
    const texts = [
      page.title,
      page.description,
      ...page.intro,
      ...page.sections.flatMap((s) => [s.heading, ...s.paragraphs, ...s.list]),
    ];
    for (const text of texts) {
      try {
        fillTemplate(text, vars, `content/legal.json (${page.key})`);
      } catch (error) {
        errors.push((error as Error).message);
      }
    }
  }

  // Images exist in /public
  checkImage("content/site.json business.logo", site.business.logo);
  checkImage("content/site.json pages.home.hero.showreel.poster", site.pages.home.hero.showreel.poster);
  site.pages.home.hero.slides.forEach((slide, i) =>
    checkImage(`content/site.json pages.home.hero.slides[${i}]`, slide),
  );
  checkImage("content/site.json pages.about.story.image", site.pages.about.story.image);
  services.forEach((s) => checkImage(`data/services.json (${s.slug})`, s.image));
  work.forEach((w) => {
    checkImage(`data/work.json (${w.slug}) cover`, w.cover);
    w.gallery.forEach((g, idx) => checkImage(`data/work.json (${w.slug}) gallery[${idx}]`, g));
  });
  journal.forEach((p) => checkImage(`data/journal.json (${p.slug}) cover`, p.cover));
  team.forEach((t) => checkImage(`data/team.json (${t.name})`, t.image));

  // Opening hours sanity
  site.contact.hours.forEach((h, i) => {
    if (h.opens === h.closes) {
      errors.push(`content/site.json contact.hours[${i}]: opens and closes are both ${h.opens}`);
    } else if (h.opens > h.closes) {
      warnings.push(
        `content/site.json contact.hours[${i}]: closes (${h.closes}) before opens (${h.opens}); treated as closing after midnight.`,
      );
    }
  });

  // SEO length hints (warnings only)
  const seoPages: [string, string, string][] = [
    ["seo", site.seo.defaultTitle, site.seo.description],
  ];
  for (const [key, p] of Object.entries(site.pages)) {
    if ("seo" in p && p.seo) {
      seoPages.push([`pages.${key}.seo`, p.seo.title, p.seo.description]);
    }
  }
  for (const [where, title, description] of seoPages) {
    if (title.length > 60) {
      warnings.push(`content/site.json ${where}: title is ${title.length} chars (aim for <= 60)`);
    }
    if (description.length > 160) {
      warnings.push(
        `content/site.json ${where}: description is ${description.length} chars (aim for <= 160)`,
      );
    }
  }

  // Live-site guard rails
  const samples = [
    ...work.filter((w) => w.sample).map((w) => `work "${w.title}"`),
    ...clients.filter((c) => c.sample).map((c) => `client "${c.name}"`),
    ...testimonials.filter((t) => t.sample).map((t) => `testimonial "${t.name}"`),
    ...team.filter((t) => t.sample).map((t) => `team member "${t.name}"`),
    ...stats.filter((s) => s.sample).map((s) => `stat "${s.label}"`),
  ];
  const placeholders = [
    site.url.includes("example.com") && "url uses example.com",
    site.contact.email.endsWith("@example.com") && "contact.email uses example.com",
    site.contact.phone.includes("98765 43210") && "contact.phone is the sample number",
  ].filter(Boolean) as string[];

  if (live) {
    for (const s of samples) {
      errors.push(
        `Live site (demoBadge.enabled=false) still has sample ${s}. Replace it or remove it.`,
      );
    }
    for (const p of placeholders) {
      errors.push(`Live site (demoBadge.enabled=false): ${p}.`);
    }
    if (site.seo.noindex) {
      warnings.push("Live site has seo.noindex=true: search engines will not index it.");
    }
  } else if (samples.length || placeholders.length) {
    warnings.push(
      `Demo mode: ${samples.length} sample item(s) and ${placeholders.length} placeholder value(s) present. They become errors when demoBadge.enabled is false.`,
    );
  }
}

for (const w of warnings) console.warn(`⚠ ${w}`);
if (errors.length) {
  for (const e of errors) console.error(`✖ ${e}`);
  console.error(`\nContent validation failed with ${errors.length} error(s).`);
  process.exit(1);
}
console.log(`✔ Content is valid${warnings.length ? ` (${warnings.length} warning(s))` : ""}.`);
