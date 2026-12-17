/**
 * Section registry: lets site.json reorder sections per page.
 */
import { Fragment, type ReactNode } from "react";

import {
  getClients,
  getFaqs,
  getFeaturedClients,
  getFeaturedJournalPosts,
  getFeaturedServices,
  getFeaturedWork,
  getProcessSteps,
  getServices,
  getSite,
  getStats,
  getTeam,
  getTestimonials,
} from "@/lib/data";
import type { Service, SharedSectionKey } from "@/lib/schema";

import { ClientsSection } from "./clients-section";
import { CtaSection } from "./cta-section";
import { FaqSection } from "./faq-section";
import { JournalSection } from "./journal-section";
import { MarqueeSection } from "./marquee-section";
import { ProcessSection } from "./process-section";
import { ServicesSection } from "./services-section";
import { StatsSection } from "./stats-section";
import { TeamSection } from "./team-section";
import { TestimonialsSection } from "./testimonials-section";
import type { SectionTone } from "./types";
import { WorkSection } from "./work-section";

export type SectionContext = { tone: SectionTone; id: string };
export type SectionRender = (ctx: SectionContext) => ReactNode;

export function SectionList<K extends string>({
  order,
  sections,
}: {
  order: readonly K[];
  sections: Record<K, SectionRender>;
}) {
  return (
    <>
      {order.map((key, i) => (
        <Fragment key={key}>
          {sections[key]({ tone: i % 2 === 1 ? "surface" : "default", id: `section-${key}` })}
        </Fragment>
      ))}
    </>
  );
}

type SharedOptions = {
  service?: Service;
  allServices?: boolean;
};

export async function sharedSections(
  options: SharedOptions = {},
): Promise<Record<SharedSectionKey, SectionRender>> {
  const { service, allServices } = options;
  const [
    site,
    services,
    featuredServices,
    featuredWork,
    featuredClients,
    allClients,
    steps,
    stats,
    team,
    allReviews,
    featuredPosts,
    allFaqs,
  ] = await Promise.all([
    getSite(),
    getServices(),
    getFeaturedServices(),
    getFeaturedWork(),
    getFeaturedClients(),
    getClients(),
    getProcessSteps(),
    getStats(),
    getTeam(),
    getTestimonials(),
    getFeaturedJournalPosts(),
    getFaqs(),
  ]);

  const { ui, blocks } = site;
  const serviceNames = Object.fromEntries(services.map((s) => [s.slug, s.title]));

  const pick = <T,>(all: T[], filtered: T[]) => (filtered.length ? filtered : all);
  const reviews = service
    ? pick(
        allReviews,
        allReviews.filter((r) => r.service === service.slug),
      )
    : allReviews;
  const workItems = service
    ? pick(
        featuredWork,
        featuredWork.filter((w) => w.services.includes(service.slug)),
      )
    : featuredWork;
  const faqs = service
    ? pick(
        allFaqs,
        allFaqs.filter((f) => f.services?.includes(service.slug)),
      )
    : allFaqs;
  const shownServices = allServices
    ? services
    : featuredServices.length
      ? featuredServices
      : services;

  return {
    marquee: (ctx) => <MarqueeSection {...ctx} items={blocks.marquee.items} />,
    work: (ctx) => (
      <WorkSection
        {...ctx}
        copy={blocks.work}
        items={workItems.slice(0, 4)}
        ui={ui}
        viewAll={{ label: ui.viewAll, href: "/work" }}
      />
    ),
    services: (ctx) => (
      <ServicesSection
        {...ctx}
        copy={blocks.services}
        services={shownServices.filter((s) => s.slug !== service?.slug)}
        learnMoreLabel={ui.learnMore}
        viewAll={
          shownServices.length < services.length
            ? { label: ui.viewAll, href: "/services" }
            : undefined
        }
      />
    ),
    process: (ctx) => <ProcessSection {...ctx} copy={blocks.process} steps={steps} />,
    stats: (ctx) => (
      <StatsSection {...ctx} copy={blocks.stats} stats={stats} sampleLabel={ui.sampleBadge} />
    ),
    clients: (ctx) => (
      <ClientsSection
        {...ctx}
        copy={blocks.clients}
        clients={featuredClients.length ? featuredClients : allClients}
        sampleLabel={ui.sampleBadge}
        viewAll={{ label: ui.viewAll, href: "/clients" }}
      />
    ),
    testimonials: (ctx) => (
      <TestimonialsSection
        {...ctx}
        copy={blocks.testimonials}
        reviews={reviews}
        sampleLabel={ui.sampleBadge}
        limit={3}
        serviceNames={serviceNames}
        viewAll={{ label: ui.viewAll, href: "/testimonials" }}
      />
    ),
    journal: (ctx) => (
      <JournalSection
        {...ctx}
        copy={blocks.journal}
        posts={featuredPosts}
        ui={ui}
        viewAll={{ label: ui.viewAll, href: "/journal" }}
      />
    ),
    faq: (ctx) => (
      <FaqSection
        {...ctx}
        copy={blocks.faq}
        faqs={faqs}
        limit={5}
        viewAll={{ label: ui.viewAll, href: "/faq" }}
      />
    ),
    team: (ctx) => (
      <TeamSection {...ctx} copy={blocks.team} team={team} sampleLabel={ui.sampleBadge} />
    ),
    cta: (ctx) => (
      <CtaSection {...ctx} copy={blocks.cta} externalLabel={ui.externalLinkSuffix} />
    ),
  };
}
