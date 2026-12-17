import type { Metadata } from "next";

import { JsonLd } from "@/components/features/json-ld";
import { PageHeader } from "@/components/sections/page-header";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { WorkSection } from "@/components/sections/work-section";
import { getPage, getSite, getWork } from "@/lib/data";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const [site, page] = await Promise.all([getSite(), getPage("work")]);
  return pageMetadata(site, {
    path: "/work",
    title: page.seo.title,
    description: page.seo.description,
  });
}

export default async function WorkPage() {
  const [site, page, work, shared] = await Promise.all([
    getSite(),
    getPage("work"),
    getWork(),
    sharedSections(),
  ]);
  const breadcrumbs = [
    { name: site.ui.home, path: "/" },
    { name: page.header.title, path: "/work" },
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
          workGrid: (ctx) => <WorkSection {...ctx} items={work} ui={site.ui} showFilters />,
        }}
      />
    </>
  );
}
