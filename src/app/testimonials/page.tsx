import type { Metadata } from "next";

import { JsonLd } from "@/components/features/json-ld";
import { PageHeader } from "@/components/sections/page-header";
import { SectionList, sharedSections } from "@/components/sections/registry";
import {
  ReviewSummarySection,
  TestimonialsSection,
} from "@/components/sections/testimonials-section";
import { getPage, getServices, getSite, getTestimonials } from "@/lib/data";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const [site, page] = await Promise.all([getSite(), getPage("testimonials")]);
  return pageMetadata(site, {
    path: "/testimonials",
    title: page.seo.title,
    description: page.seo.description,
  });
}

export default async function TestimonialsPage() {
  const [site, page, reviews, services, shared] = await Promise.all([
    getSite(),
    getPage("testimonials"),
    getTestimonials(),
    getServices(),
    sharedSections(),
  ]);
  const serviceNames = Object.fromEntries(services.map((s) => [s.slug, s.title]));
  const breadcrumbs = [
    { name: site.ui.home, path: "/" },
    { name: page.header.title, path: "/testimonials" },
  ];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(site, breadcrumbs)} />
      <PageHeader
        eyebrow={page.header.eyebrow}
        title={page.header.title}
        subtitle={page.header.subtitle}
        breadcrumbs={breadcrumbs}
        breadcrumbLabel={site.ui.breadcrumb}
      />
      <SectionList
        order={page.sections}
        sections={{
          ...shared,
          reviewSummary: (ctx) => (
            <ReviewSummarySection
              {...ctx}
              reviews={reviews}
              labels={site.ui.reviews}
              writeReview={page.writeReview}
              externalLabel={site.ui.externalLinkSuffix}
            />
          ),
          reviewList: (ctx) => (
            <TestimonialsSection
              {...ctx}
              reviews={reviews}
              sampleLabel={site.ui.sampleBadge}
              serviceNames={serviceNames}
            />
          ),
        }}
      />
    </>
  );
}
