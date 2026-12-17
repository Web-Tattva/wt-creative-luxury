import type { Metadata } from "next";

import { JsonLd } from "@/components/features/json-ld";
import { FaqSection } from "@/components/sections/faq-section";
import { PageHeader } from "@/components/sections/page-header";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { getFaqs, getPage, getSite } from "@/lib/data";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const [site, page] = await Promise.all([getSite(), getPage("faq")]);
  return pageMetadata(site, {
    path: "/faq",
    title: page.seo.title,
    description: page.seo.description,
  });
}

export default async function FaqPage() {
  const [site, page, faqs, shared] = await Promise.all([
    getSite(),
    getPage("faq"),
    getFaqs(),
    sharedSections(),
  ]);
  const breadcrumbs = [
    { name: site.ui.home, path: "/" },
    { name: page.header.title, path: "/faq" },
  ];

  return (
    <>
      <JsonLd data={[breadcrumbJsonLd(site, breadcrumbs), faqJsonLd(faqs)]} />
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
          faqList: (ctx) => <FaqSection {...ctx} faqs={faqs} />,
        }}
      />
    </>
  );
}
