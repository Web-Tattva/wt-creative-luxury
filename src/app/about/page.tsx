import type { Metadata } from "next";

import { JsonLd } from "@/components/features/json-ld";
import { StorySection, ValuesSection } from "@/components/sections/about-sections";
import { PageHeader } from "@/components/sections/page-header";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { getPage, getSite } from "@/lib/data";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const [site, page] = await Promise.all([getSite(), getPage("about")]);
  return pageMetadata(site, {
    path: "/about",
    title: page.seo.title,
    description: page.seo.description,
  });
}

export default async function AboutPage() {
  const [site, page, shared] = await Promise.all([
    getSite(),
    getPage("about"),
    sharedSections(),
  ]);
  const breadcrumbs = [
    { name: site.ui.home, path: "/" },
    { name: page.header.title, path: "/about" },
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
          story: (ctx) => <StorySection {...ctx} story={page.story} />,
          values: (ctx) => <ValuesSection {...ctx} values={page.values} />,
        }}
      />
    </>
  );
}
