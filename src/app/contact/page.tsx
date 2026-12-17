import type { Metadata } from "next";

import { JsonLd } from "@/components/features/json-ld";
import { ContactMainSection, MapSection } from "@/components/sections/contact-sections";
import { PageHeader } from "@/components/sections/page-header";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { getLegalPages, getPage, getServices, getSite } from "@/lib/data";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const [site, page] = await Promise.all([getSite(), getPage("contact")]);
  return pageMetadata(site, {
    path: "/contact",
    title: page.seo.title,
    description: page.seo.description,
  });
}

export default async function ContactPage() {
  const [site, page, services, legalPages, shared] = await Promise.all([
    getSite(),
    getPage("contact"),
    getServices(),
    getLegalPages(),
    sharedSections(),
  ]);
  const privacy = legalPages.find((p) => p.key === "privacy");
  const privacyHref = privacy ? `/legal/${privacy.slug}` : null;
  const breadcrumbs = [
    { name: site.ui.home, path: "/" },
    { name: page.header.title, path: "/contact" },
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
          contactMain: (ctx) => (
            <ContactMainSection
              {...ctx}
              site={site}
              services={services}
              privacyHref={privacyHref}
            />
          ),
          map: (ctx) => <MapSection {...ctx} copy={page.map} site={site} />,
        }}
      />
    </>
  );
}
