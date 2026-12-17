/**
 * Data access layer. THE ONLY place that knows where content comes from.
 *
 * Every function reads local JSON (content/*.json, data/*.json) and validates it
 * with the zod schemas in ./schema.ts. Server-only.
 */
import { z } from "zod";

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
  type ClientItem,
  type Faq,
  type JournalPost,
  type LegalKey,
  type LegalPage,
  type ProcessStep,
  type Service,
  type Site,
  type Stat,
  type TeamMember,
  type Testimonial,
  type UiStrings,
  type WorkItem,
} from "./schema";
import { fillTemplate } from "./template";

function parse<T extends z.ZodType>(file: string, schema: T, data: unknown): z.output<T> {
  const result = schema.safeParse(data);
  if (!result.success) {
    throw new Error(`Invalid content in ${file}:\n${z.prettifyError(result.error)}`);
  }
  return result.data;
}

function once<T>(load: () => Promise<T>): () => Promise<T> {
  let cached: Promise<T> | undefined;
  return () => {
    cached ??= load().catch((error: unknown) => {
      cached = undefined;
      throw error;
    });
    return cached;
  };
}

const loadSite = once(async () =>
  parse("content/site.json", siteSchema, (await import("@content/site.json")).default),
);
const loadLegal = once(async () =>
  parse("content/legal.json", legalSchema, (await import("@content/legal.json")).default),
);
const loadServices = once(async () =>
  parse("data/services.json", servicesSchema, (await import("@data/services.json")).default),
);
const loadWork = once(async () =>
  parse("data/work.json", workSchema, (await import("@data/work.json")).default),
);
const loadClients = once(async () =>
  parse("data/clients.json", clientsSchema, (await import("@data/clients.json")).default),
);
const loadTeam = once(async () =>
  parse("data/team.json", teamSchema, (await import("@data/team.json")).default),
);
const loadTestimonials = once(async () =>
  parse(
    "data/testimonials.json",
    testimonialsSchema,
    (await import("@data/testimonials.json")).default,
  ),
);
const loadJournal = once(async () =>
  parse("data/journal.json", journalSchema, (await import("@data/journal.json")).default),
);
const loadProcess = once(async () =>
  parse("data/process.json", processSchema, (await import("@data/process.json")).default),
);
const loadFaqs = once(async () =>
  parse("data/faqs.json", faqsSchema, (await import("@data/faqs.json")).default),
);
const loadStats = once(async () =>
  parse("data/stats.json", statsSchema, (await import("@data/stats.json")).default),
);

/* -------------------------------------------------------------------------- */
/* Site                                                                       */
/* -------------------------------------------------------------------------- */

export async function getSite(): Promise<Site> {
  return loadSite();
}

export async function getUi(): Promise<UiStrings> {
  return (await loadSite()).ui;
}

export async function getPage<K extends keyof Site["pages"]>(key: K): Promise<Site["pages"][K]> {
  return (await loadSite()).pages[key];
}

export async function getTemplateVars(): Promise<Record<string, string>> {
  const site = await loadSite();
  const a = site.contact.address;
  const address = [a.street, a.locality, `${a.city} ${a.postalCode}`, a.region, a.country]
    .filter(Boolean)
    .join(", ");
  return {
    url: site.url,
    year: String(new Date().getFullYear()),
    name: site.business.name,
    "business.name": site.business.name,
    "business.legalName": site.business.legalName,
    "contact.email": site.contact.email,
    "contact.phone": site.contact.phone,
    address,
    "compliance.jurisdiction": site.compliance.jurisdiction,
    "grievance.name": site.compliance.grievanceOfficer?.name ?? site.business.legalName,
    "grievance.email": site.compliance.grievanceOfficer?.email ?? site.contact.email,
  };
}

/* -------------------------------------------------------------------------- */
/* Collections                                                                */
/* -------------------------------------------------------------------------- */

export async function getServices(): Promise<Service[]> {
  return loadServices();
}

export async function getFeaturedServices(): Promise<Service[]> {
  return (await loadServices()).filter((s) => s.featured);
}

export async function getService(slug: string): Promise<Service | undefined> {
  return (await loadServices()).find((s) => s.slug === slug);
}

export async function getWork(): Promise<WorkItem[]> {
  return loadWork();
}

export async function getFeaturedWork(): Promise<WorkItem[]> {
  return (await loadWork()).filter((w) => w.featured);
}

export async function getWorkItem(slug: string): Promise<WorkItem | undefined> {
  return (await loadWork()).find((w) => w.slug === slug);
}

export async function getClients(): Promise<ClientItem[]> {
  return loadClients();
}

export async function getFeaturedClients(): Promise<ClientItem[]> {
  return (await loadClients()).filter((c) => c.featured);
}

export async function getTeam(): Promise<TeamMember[]> {
  return loadTeam();
}

export async function getTestimonials(
  filter: { service?: string; work?: string } = {},
): Promise<Testimonial[]> {
  return (await loadTestimonials()).filter(
    (t) =>
      (!filter.service || t.service === filter.service) &&
      (!filter.work || t.work === filter.work),
  );
}

export async function getJournalPosts(): Promise<JournalPost[]> {
  return loadJournal();
}

export async function getFeaturedJournalPosts(): Promise<JournalPost[]> {
  return (await loadJournal()).filter((p) => p.featured);
}

export async function getJournalPost(slug: string): Promise<JournalPost | undefined> {
  return (await loadJournal()).find((p) => p.slug === slug);
}

export async function getProcessSteps(): Promise<ProcessStep[]> {
  return loadProcess();
}

export async function getFaqs(service?: string): Promise<Faq[]> {
  const faqs = await loadFaqs();
  return service ? faqs.filter((f) => f.services?.includes(service)) : faqs;
}

export async function getStats(): Promise<Stat[]> {
  return loadStats();
}

/* -------------------------------------------------------------------------- */
/* Legal pages                                                                */
/* -------------------------------------------------------------------------- */

function fillLegalPage(page: LegalPage, vars: Record<string, string>): LegalPage {
  const fill = (s: string) => fillTemplate(s, vars, `content/legal.json (${page.key})`);
  return {
    ...page,
    title: fill(page.title),
    description: fill(page.description),
    intro: page.intro.map(fill),
    sections: page.sections.map((section) => ({
      heading: fill(section.heading),
      paragraphs: section.paragraphs.map(fill),
      list: section.list.map(fill),
    })),
  };
}

export async function getLegalPages(): Promise<LegalPage[]> {
  const [site, legal, vars] = await Promise.all([loadSite(), loadLegal(), getTemplateVars()]);
  const enabled = site.compliance.legalPages;
  return legal.pages
    .filter((page) => enabled[page.key as LegalKey])
    .map((page) => fillLegalPage(page, vars));
}

export async function getLegalPage(slug: string): Promise<LegalPage | undefined> {
  return (await getLegalPages()).find((p) => p.slug === slug);
}
