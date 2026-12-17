import type { Metadata } from "next";

import { JsonLd } from "@/components/features/json-ld";
import { ClientWallSection } from "@/components/sections/clients-section";
import { PageHeader } from "@/components/sections/page-header";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { getClients, getPage, getSite } from "@/lib/data";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const [site, page] = await Promise.all([getSite(), getPage("clients")]);
  return pageMetadata(site, {
    path: "/clients",
    title: page.seo.title,
    description: page.seo.description,
  });
}

export default async function ClientsPage() {
  const [site, page, clients, shared] = await Promise.all([
    getSite(),
    getPage("clients"),
    getClients(),
    sharedSections(),
  ]);
  const breadcrumbs = [
    { name: site.ui.home, path: "/" },
    { name: page.header.title, path: "/clients" },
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
          clientWall: (ctx) => (
            <ClientWallSection
              {...ctx}
              title={page.wallTitle}
              subtitle={page.wallSubtitle}
              clients={clients}
              sampleLabel={site.ui.sampleBadge}
            />
          ),
        }}
      />
    </>
  );
}
