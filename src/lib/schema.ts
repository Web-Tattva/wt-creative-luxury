/**
 * zod schemas for every content file (content/*.json, data/*.json) and for form input.
 *
 * - Objects are strict: an unknown or misspelled key is an error, not silently ignored.
 * - `pnpm validate` (scripts/validate-content.ts) runs these plus cross-file checks.
 * - src/lib/data.ts parses with these too, so `pnpm build` fails on invalid content.
 *
 * This file is imported by client components (contact & brief forms), so keep it free
 * of heavy imports: only zod and plain string lists.
 */
import { z } from "zod";

import { ICON_NAMES } from "@/components/primitives/icon-names";
import { BUSINESS_CATEGORIES } from "@/lib/seo/categories";
import { COLOR_PRESET_NAMES } from "@/theme/presets";

/* -------------------------------------------------------------------------- */
/* Building blocks                                                            */
/* -------------------------------------------------------------------------- */

export const text = z.string().trim().min(1, "Must not be empty");

/** Internal path ("/about"), in-page anchor ("#contact"), or absolute http(s)/mailto/tel URL. */
export const href = text.refine(
  (v) => /^(\/(?!\/)|#|https?:\/\/|mailto:|tel:)/.test(v),
  "Must start with '/', '#', 'https://', 'http://', 'mailto:' or 'tel:'",
);

/** Image path in /public (starts with "/") or an absolute https URL. */
export const imageSrc = text.refine(
  (v) => /^(\/(?!\/)|https:\/\/)/.test(v),
  "Must be a /public path (starting with '/') or an https:// URL",
);

export const slug = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and single hyphens");

const time24 = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Use 24h HH:MM, e.g. 09:30");

export const DAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"] as const;
export const daySchema = z.enum(DAYS);

export const iconName = z.enum(ICON_NAMES);

export const SOCIAL_PLATFORMS = [
  "facebook",
  "instagram",
  "youtube",
  "whatsapp",
  "x",
  "linkedin",
  "pinterest",
  "google",
  "threads",
  "telegram",
] as const;

export const linkSchema = z.strictObject({
  label: text,
  href,
});

export const imageSchema = z.strictObject({
  src: imageSrc,
  alt: z.string().trim(),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  blurDataURL: z.string().startsWith("data:image/").optional(),
});

export const sectionCopySchema = z.strictObject({
  eyebrow: text.optional(),
  title: text,
  subtitle: text.optional(),
});

export const pageSeoSchema = z.strictObject({
  title: text,
  description: text.max(300),
});

const pageHeaderSchema = z.strictObject({
  eyebrow: text.optional(),
  title: text,
  subtitle: text.optional(),
});

/* -------------------------------------------------------------------------- */
/* Section keys (reorderable per page from site.json)                         */
/* -------------------------------------------------------------------------- */

export const SHARED_SECTION_KEYS = [
  "marquee",
  "work",
  "services",
  "process",
  "stats",
  "clients",
  "testimonials",
  "journal",
  "faq",
  "team",
  "cta",
] as const;
export type SharedSectionKey = (typeof SHARED_SECTION_KEYS)[number];

export const PAGE_SECTION_KEYS = {
  home: ["hero", "showreel"],
  work: ["workGrid"],
  caseStudy: ["caseHero", "caseBrief", "caseProcess", "caseGallery", "caseResults"],
  services: [],
  serviceDetail: ["serviceDetail"],
  about: ["story", "values"],
  clients: ["clientWall"],
  testimonials: ["reviewSummary", "reviewList"],
  journal: ["journalGrid"],
  journalArticle: ["articleBody", "relatedArticles"],
  startProject: ["projectBrief"],
  faq: ["faqList"],
  contact: ["contactMain", "map"],
} as const satisfies Record<string, readonly string[]>;

export type PageSectionsKey = keyof typeof PAGE_SECTION_KEYS;
export type SectionKeyFor<P extends PageSectionsKey> =
  | SharedSectionKey
  | (typeof PAGE_SECTION_KEYS)[P][number];

function sectionsFor<P extends PageSectionsKey>(page: P) {
  const allowed = [...SHARED_SECTION_KEYS, ...PAGE_SECTION_KEYS[page]] as unknown as [
    SectionKeyFor<P>,
    ...SectionKeyFor<P>[],
  ];
  return z
    .array(z.enum(allowed))
    .min(1)
    .refine((keys) => new Set(keys).size === keys.length, "Each section may appear only once per page");
}

/* -------------------------------------------------------------------------- */
/* content/site.json                                                          */
/* -------------------------------------------------------------------------- */

const addressSchema = z.strictObject({
  street: text,
  locality: z.string().trim(),
  city: text,
  region: text,
  postalCode: text,
  country: text,
  countryCode: z.string().regex(/^[A-Z]{2}$/, "ISO 3166-1 alpha-2, e.g. IN"),
});

const hoursSchema = z.strictObject({
  days: z.array(daySchema).min(1),
  opens: time24,
  closes: time24,
});

const uiSchema = z.strictObject({
  skipToContent: text,
  home: text,
  openMenu: text,
  closeMenu: text,
  close: text,
  breadcrumb: text,
  menuTitle: text,
  toggleTheme: text,
  callNow: text,
  whatsapp: text,
  whatsappAria: text,
  email: text,
  getDirections: text,
  learnMore: text,
  viewAll: text,
  backToServices: text,
  backToWork: text,
  backToJournal: text,
  sampleBadge: text,
  externalLinkSuffix: text,
  cursorLabels: z.strictObject({
    view: text,
    play: text,
    read: text,
  }),
  contactInfo: z.strictObject({
    phone: text,
    email: text,
    address: text,
    hours: text,
    closed: text,
  }),
  days: z.strictObject({
    Mo: text,
    Tu: text,
    We: text,
    Th: text,
    Fr: text,
    Sa: text,
    Su: text,
  }),
  map: z.strictObject({
    load: text,
    note: text,
    iframeTitle: text,
  }),
  slideshow: z.strictObject({
    label: text,
    pause: text,
    play: text,
    counterTemplate: text,
  }),
  video: z.strictObject({
    play: text,
    close: text,
    durationLabel: text,
  }),
  lightbox: z.strictObject({
    openImage: text,
    previous: text,
    next: text,
    close: text,
    counterTemplate: text,
  }),
  cookie: z.strictObject({
    message: text,
    accept: text,
    decline: text,
    policyLink: text,
  }),
  work: z.strictObject({
    allCategories: text,
    viewCaseStudy: text,
    emptyState: text,
    clientLabel: text,
    yearLabel: text,
    deliverablesLabel: text,
    nextCaseStudy: text,
  }),
  journal: z.strictObject({
    allCategories: text,
    readArticle: text,
    publishedLabel: text,
    byLabel: text,
    relatedTitle: text,
  }),
  reviews: z.strictObject({
    average: text,
    basedOn: text,
    starRow: text,
    service: text,
  }),
  form: z.strictObject({
    labels: z.strictObject({
      name: text,
      phone: text,
      email: text,
      service: text,
      message: text,
      consent: text,
    }),
    placeholders: z.strictObject({
      name: z.string(),
      phone: z.string(),
      email: z.string(),
      message: z.string(),
    }),
    optional: text,
    selectService: text,
    submit: text,
    submitting: text,
    successTitle: text,
    successMessage: text,
    errorMessage: text,
    errors: z.strictObject({
      required: text,
      invalidEmail: text,
      invalidPhone: text,
      tooShort: text,
      tooLong: text,
      consent: text,
    }),
  }),
  brief: z.strictObject({
    labels: z.strictObject({
      services: text,
      budget: text,
      timeline: text,
      company: text,
      website: text,
      name: text,
      email: text,
      phone: text,
      summary: text,
      consent: text,
    }),
    placeholders: z.strictObject({
      company: z.string(),
      website: z.string(),
      name: z.string(),
      email: z.string(),
      phone: z.string(),
      summary: z.string(),
    }),
    budgets: z.array(text).min(1),
    timelines: z.array(text).min(1),
    submit: text,
    submitting: text,
    successTitle: text,
    successMessage: text,
    referenceLabel: text,
    startOver: text,
    asideTitle: text,
    asideSubtitle: text,
    asidePoints: z.array(text).min(1),
  }),
  footer: z.strictObject({
    contact: text,
    legal: text,
    followUs: text,
    gstin: text,
  }),
  legal: z.strictObject({
    lastUpdated: text,
  }),
  notFound: z.strictObject({
    code: text,
    title: text,
    message: text,
    cta: text,
  }),
});

const pagesSchema = z.strictObject({
  home: z.strictObject({
    seo: pageSeoSchema,
    sections: sectionsFor("home"),
    hero: z.strictObject({
      eyebrow: text,
      title: text,
      subtitle: text,
      primaryCta: linkSchema,
      secondaryCta: linkSchema.optional(),
      /** Large full-bleed images that crossfade slowly. The first one is the LCP image and the static fallback. */
      slides: z.array(imageSchema.extend({ caption: text.optional() })).min(1).max(5),
      /** Seconds each slide stays before the next soft crossfade. */
      slideSeconds: z.number().min(4).max(20),
      showreel: z.strictObject({
        eyebrow: text.optional(),
        title: text,
        duration: text,
        caption: text,
        poster: imageSchema,
      }),
      highlights: z.array(text).max(4),
    }),
  }),
  work: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    sections: sectionsFor("work"),
  }),
  caseStudy: z.strictObject({
    sections: sectionsFor("caseStudy"),
    briefTitle: text,
    challengeLabel: text,
    approachLabel: text,
    deliverablesLabel: text,
    processTitle: text,
    galleryTitle: text,
    resultsTitle: text,
  }),
  services: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    sections: sectionsFor("services"),
    detail: z.strictObject({
      sections: sectionsFor("serviceDetail"),
      featuresTitle: text,
      priceTitle: text,
      priceNote: text,
      ctaTitle: text,
      ctaSubtitle: text.optional(),
    }),
  }),
  about: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    sections: sectionsFor("about"),
    story: z.strictObject({
      eyebrow: text.optional(),
      title: text,
      paragraphs: z.array(text).min(1),
      image: imageSchema.optional(),
    }),
    values: sectionCopySchema.extend({
      items: z.array(z.strictObject({ icon: iconName, title: text, description: text })).max(6),
    }),
  }),
  clients: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    sections: sectionsFor("clients"),
    wallTitle: text,
    wallSubtitle: text,
  }),
  testimonials: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    sections: sectionsFor("testimonials"),
    writeReview: linkSchema.optional(),
  }),
  journal: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    sections: sectionsFor("journal"),
    article: z.strictObject({
      sections: sectionsFor("journalArticle"),
    }),
  }),
  startProject: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    sections: sectionsFor("startProject"),
    form: sectionCopySchema,
  }),
  faq: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    sections: sectionsFor("faq"),
  }),
  contact: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    sections: sectionsFor("contact"),
    form: sectionCopySchema,
    info: sectionCopySchema,
    map: sectionCopySchema,
  }),
});

const blocksSchema = z.strictObject({
  marquee: z.strictObject({
    items: z.array(text).min(2),
  }),
  work: sectionCopySchema,
  services: sectionCopySchema,
  process: sectionCopySchema,
  stats: sectionCopySchema,
  clients: sectionCopySchema,
  testimonials: sectionCopySchema,
  journal: sectionCopySchema,
  faq: sectionCopySchema,
  team: sectionCopySchema,
  cta: z.strictObject({
    eyebrow: text.optional(),
    title: text,
    subtitle: text.optional(),
    primary: linkSchema,
    secondary: linkSchema.optional(),
  }),
});

export const siteSchema = z.strictObject({
  url: z
    .url({ protocol: /^https?$/ })
    .refine((v) => !v.endsWith("/"), "No trailing slash, e.g. https://example.com"),
  locale: z.string().regex(/^[a-z]{2}(-[A-Z]{2})?$/, "e.g. en or en-IN"),
  business: z.strictObject({
    name: text,
    legalName: text,
    tagline: text,
    description: text.max(500),
    category: z.enum(BUSINESS_CATEGORIES),
    schemaType: text.optional(),
    foundedYear: z.number().int().min(1800).max(2100).optional(),
    priceRange: text.optional(),
    logo: imageSchema.optional(),
  }),
  contact: z.strictObject({
    phone: text.regex(/^\+?[\d\s\-()]{7,20}$/, "Digits, spaces, +, -, ( ) only"),
    whatsapp: z.string().regex(/^\d{8,15}$/, "Digits only incl. country code, no +"),
    whatsappMessage: text,
    email: z.email(),
    address: addressSchema,
    geo: z.strictObject({
      lat: z.number().min(-90).max(90),
      lng: z.number().min(-180).max(180),
    }),
    hours: z.array(hoursSchema),
    hoursNote: text.optional(),
  }),
  social: z.array(
    z.strictObject({
      platform: z.enum(SOCIAL_PLATFORMS),
      url: z.url({ protocol: /^https$/ }),
      label: text,
    }),
  ),
  youtube: z.strictObject({
    channelUrl: z.url({ protocol: /^https$/ }).optional(),
    featuredVideoId: z
      .string()
      .regex(/^[\w-]{11}$/, "11-character YouTube video id")
      .optional(),
    featuredVideoTitle: text.optional(),
  }),
  nav: z.strictObject({
    main: z.array(linkSchema).min(1).max(8),
    cta: linkSchema,
  }),
  footer: z.strictObject({
    about: text,
    columns: z.array(z.strictObject({ title: text, links: z.array(linkSchema).min(1) })).max(3),
    copyright: text,
  }),
  seo: z.strictObject({
    titleTemplate: text.refine((v) => v.includes("%s"), "Must contain %s"),
    defaultTitle: text,
    description: text.max(300),
    keywords: z.array(text),
    twitterHandle: z
      .string()
      .regex(/^@\w{1,15}$/, "e.g. @business")
      .optional(),
    noindex: z.boolean(),
  }),
  compliance: z.strictObject({
    cookieNotice: z.boolean(),
    legalPages: z.strictObject({
      privacy: z.boolean(),
      terms: z.boolean(),
      refund: z.boolean(),
      shipping: z.boolean(),
    }),
    legalLastUpdated: z.iso.date(),
    jurisdiction: text,
    gstin: text.optional(),
    grievanceOfficer: z
      .strictObject({
        name: text,
        email: z.email(),
      })
      .optional(),
  }),
  features: z.strictObject({
    lite: z.boolean(),
    smoothScroll: z.boolean(),
    whatsappButton: z.boolean(),
    mobileCallBar: z.boolean(),
    themeToggle: z.boolean(),
    customCursor: z.boolean(),
  }),
  theme: z.strictObject({
    defaultMode: z.enum(["light", "dark", "system"]),
    colorPreset: z.enum(COLOR_PRESET_NAMES),
  }),
  demoBadge: z.strictObject({
    enabled: z.boolean(),
    label: text,
    href: z.url({ protocol: /^https$/ }),
  }),
  forms: z.strictObject({
    endpoint: z.union([z.literal(""), z.url({ protocol: /^https$/ })]),
  }),
  blocks: blocksSchema,
  pages: pagesSchema,
  ui: uiSchema,
});

export type Site = z.infer<typeof siteSchema>;
export type Blocks = Site["blocks"];
export type UiStrings = Site["ui"];
export type Link = z.infer<typeof linkSchema>;
export type ImageData = z.infer<typeof imageSchema>;
export type SectionCopy = z.infer<typeof sectionCopySchema>;
export type Day = z.infer<typeof daySchema>;
export type SocialPlatform = (typeof SOCIAL_PLATFORMS)[number];

/* -------------------------------------------------------------------------- */
/* data/*.json                                                                */
/* -------------------------------------------------------------------------- */

const sample = z.boolean();

export const serviceSchema = z.strictObject({
  slug,
  title: text,
  summary: text.max(200),
  description: z.array(text).min(1),
  icon: iconName,
  image: imageSchema.optional(),
  features: z.array(text),
  price: text.optional(),
  featured: z.boolean(),
  seo: pageSeoSchema.optional(),
});

export const workItemSchema = z.strictObject({
  slug,
  title: text,
  client: text,
  year: text,
  category: slug,
  categoryLabel: text,
  summary: text.max(240),
  cover: imageSchema,
  featured: z.boolean(),
  sample,
  metrics: z.array(z.strictObject({ value: text, label: text })).min(1).max(4),
  brief: z.strictObject({
    challenge: text,
    approach: text,
    deliverables: z.array(text).min(1),
  }),
  processSteps: z
    .array(z.strictObject({ phase: text, title: text, detail: text }))
    .min(1),
  gallery: z
    .array(
      imageSchema.extend({
        caption: text.optional(),
      }),
    )
    .min(1),
  results: z.strictObject({
    headline: text,
    summary: text,
    outcomes: z.array(text).min(1),
  }),
  services: z.array(slug).min(1),
  seo: pageSeoSchema.optional(),
});

export const clientSchema = z.strictObject({
  name: text,
  sector: text,
  city: text,
  featured: z.boolean(),
  sample,
});

export const teamMemberSchema = z.strictObject({
  name: text,
  role: text,
  bio: text.optional(),
  image: imageSchema.optional(),
  sample,
});

export const testimonialSchema = z.strictObject({
  name: text,
  role: text,
  company: text,
  quote: text,
  rating: z.number().int().min(1).max(5),
  service: slug.optional(),
  work: slug.optional(),
  date: text.optional(),
  sample,
});

export const journalPostSchema = z.strictObject({
  slug,
  title: text,
  excerpt: text.max(260),
  category: slug,
  categoryLabel: text,
  publishedAt: text,
  readTime: text,
  author: text,
  authorRole: text,
  cover: imageSchema,
  featured: z.boolean(),
  tags: z.array(text).min(1),
  body: z
    .array(
      z.strictObject({
        heading: text.optional(),
        paragraphs: z.array(text).min(1),
      }),
    )
    .min(1),
  seo: pageSeoSchema.optional(),
});

export const processStepSchema = z.strictObject({
  step: text,
  icon: iconName,
  title: text,
  description: text,
  deliverable: text,
});

export const faqSchema = z.strictObject({
  question: text,
  answer: text,
  services: z.array(slug).optional(),
});

export const statSchema = z.strictObject({
  value: text,
  label: text,
  detail: text.optional(),
  sample,
});

export const servicesSchema = z.array(serviceSchema);
export const workSchema = z.array(workItemSchema);
export const clientsSchema = z.array(clientSchema);
export const teamSchema = z.array(teamMemberSchema);
export const testimonialsSchema = z.array(testimonialSchema);
export const journalSchema = z.array(journalPostSchema);
export const processSchema = z.array(processStepSchema);
export const faqsSchema = z.array(faqSchema);
export const statsSchema = z.array(statSchema);

export type Service = z.infer<typeof serviceSchema>;
export type WorkItem = z.infer<typeof workItemSchema>;
export type ClientItem = z.infer<typeof clientSchema>;
export type TeamMember = z.infer<typeof teamMemberSchema>;
export type Testimonial = z.infer<typeof testimonialSchema>;
export type JournalPost = z.infer<typeof journalPostSchema>;
export type ProcessStep = z.infer<typeof processStepSchema>;
export type Faq = z.infer<typeof faqSchema>;
export type Stat = z.infer<typeof statSchema>;

/* -------------------------------------------------------------------------- */
/* content/legal.json                                                         */
/* -------------------------------------------------------------------------- */

export const LEGAL_KEYS = ["privacy", "terms", "refund", "shipping"] as const;
export type LegalKey = (typeof LEGAL_KEYS)[number];

export const legalSchema = z.strictObject({
  pages: z
    .array(
      z.strictObject({
        key: z.enum(LEGAL_KEYS),
        slug,
        title: text,
        description: text.max(300),
        intro: z.array(text),
        sections: z
          .array(
            z.strictObject({
              heading: text,
              paragraphs: z.array(text).default([]),
              list: z.array(text).default([]),
            }),
          )
          .min(1),
      }),
    )
    .refine(
      (pages) => LEGAL_KEYS.every((k) => pages.filter((p) => p.key === k).length === 1),
      `Exactly one page per key: ${LEGAL_KEYS.join(", ")}`,
    ),
});

export type Legal = z.infer<typeof legalSchema>;
export type LegalPage = Legal["pages"][number];

/* -------------------------------------------------------------------------- */
/* Forms                                                                      */
/* -------------------------------------------------------------------------- */

export type FormErrorCode = keyof UiStrings["form"]["errors"];
const err = (code: FormErrorCode) => ({ error: code });

export const contactFormSchema = z.object({
  name: z.string().trim().min(1, err("required")).min(2, err("tooShort")).max(80, err("tooLong")),
  phone: z
    .string()
    .trim()
    .min(1, err("required"))
    .regex(/^\+?[\d\s\-()]{7,20}$/, err("invalidPhone")),
  email: z.union([z.literal(""), z.email(err("invalidEmail")).max(120, err("tooLong"))]),
  service: z.string().max(120, err("tooLong")),
  message: z.string().trim().min(1, err("required")).min(10, err("tooShort")).max(2000, err("tooLong")),
  consent: z.boolean().refine((v) => v, err("consent")),
  company: z.string().max(0).optional(),
});

export const briefFormSchema = z.object({
  services: z.array(z.string()).min(1, err("required")),
  budget: z.string().trim().min(1, err("required")),
  timeline: z.string().trim().min(1, err("required")),
  brandName: z.string().trim().min(1, err("required")).max(120, err("tooLong")),
  website: z.string().trim().max(200, err("tooLong")).optional(),
  name: z.string().trim().min(1, err("required")).min(2, err("tooShort")).max(80, err("tooLong")),
  email: z.email(err("invalidEmail")).max(120, err("tooLong")),
  phone: z
    .string()
    .trim()
    .min(1, err("required"))
    .regex(/^\+?[\d\s\-()]{7,20}$/, err("invalidPhone")),
  summary: z.string().trim().min(1, err("required")).min(15, err("tooShort")).max(3000, err("tooLong")),
  consent: z.boolean().refine((v) => v, err("consent")),
  company: z.string().max(0).optional(),
});

export type ContactFormInput = z.input<typeof contactFormSchema>;
export type ContactFormValues = z.output<typeof contactFormSchema>;
export type BriefFormInput = z.input<typeof briefFormSchema>;
export type BriefFormValues = z.output<typeof briefFormSchema>;

export type FormKind = "contact" | "brief";
export type SubmitFormResult =
  | { ok: true; reference?: string }
  | { ok: false; error: "invalid" | "network" };
