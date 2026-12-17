import type { Metadata } from "next";

import { JsonLd } from "@/components/features/json-ld";
import { BriefSection } from "@/components/sections/brief-section";
import { PageHeader } from "@/components/sections/page-header";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { getLegalPages, getPage, getServices, getSite } from "@/lib/data";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const [site, page] = await Promise.all([getSite(), getPage("startProject")]);
  return pageMetadata(site, {
    path: "/start-a-project",
    title: page.seo.title,
    description: page.seo.description,
  });
}

export default async function StartProjectPage() {
  const [site, page, services, legalPages, shared] = await Promise.all([
    getSite(),
    getPage("startProject"),
    getServices(),
    getLegalPages(),
    sharedSections(),
  ]);
  const privacy = legalPages.find((p) => p.key === "privacy");
  const privacyHref = privacy ? `/legal/${privacy.slug}` : null;
  const breadcrumbs = [
    { name: site.ui.home, path: "/" },
    { name: page.header.title, path: "/start-a-project" },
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
          projectBrief: (ctx) => (
            <BriefSection
              {...ctx}
              copy={page.form}
              briefCopy={site.ui.brief}
              formCopy={site.ui.form}
              services={services}
              privacy={{ label: site.ui.cookie.policyLink, href: privacyHref }}
              endpoint={site.forms.endpoint}
            />
          ),
        }}
      />
    </>
  );
}
