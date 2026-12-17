import type { Metadata } from "next";

import { JsonLd } from "@/components/features/json-ld";
import { JournalGridSection } from "@/components/sections/journal-section";
import { PageHeader } from "@/components/sections/page-header";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { getJournalPosts, getPage, getSite } from "@/lib/data";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const [site, page] = await Promise.all([getSite(), getPage("journal")]);
  return pageMetadata(site, {
    path: "/journal",
    title: page.seo.title,
    description: page.seo.description,
  });
}

export default async function JournalPage() {
  const [site, page, posts, shared] = await Promise.all([
    getSite(),
    getPage("journal"),
    getJournalPosts(),
    sharedSections(),
  ]);
  const breadcrumbs = [
    { name: site.ui.home, path: "/" },
    { name: page.header.title, path: "/journal" },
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
          journalGrid: (ctx) => <JournalGridSection {...ctx} posts={posts} ui={site.ui} />,
        }}
      />
    </>
  );
}
