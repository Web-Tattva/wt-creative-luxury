import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/features/json-ld";
import {
  CaseBriefSection,
  CaseGallerySection,
  CaseHeroSection,
  CaseProcessSection,
  CaseResultsSection,
} from "@/components/sections/case-study-sections";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { getPage, getSite, getWork, getWorkItem } from "@/lib/data";
import { EMPTY_STATIC_PARAM, slugParams, workPath } from "@/lib/routes";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

export const dynamicParams = false;

export async function generateStaticParams() {
  const work = await getWork();
  return slugParams(work.map((w) => w.slug));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  if (slug === EMPTY_STATIC_PARAM) return {};
  const [site, item] = await Promise.all([getSite(), getWorkItem(slug)]);
  if (!item) return {};
  return pageMetadata(site, {
    path: workPath(item.slug),
    title: item.seo?.title ?? `${item.title} — ${item.client}`,
    description: item.seo?.description ?? item.summary,
  });
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  if (slug === EMPTY_STATIC_PARAM) notFound();

  const [site, copy, allWork, item, shared] = await Promise.all([
    getSite(),
    getPage("caseStudy"),
    getWork(),
    getWorkItem(slug),
    sharedSections(),
  ]);
  if (!item) notFound();

  const idx = allWork.findIndex((w) => w.slug === item.slug);
  const nextWork = allWork.length > 1 ? allWork[(idx + 1) % allWork.length] : undefined;

  const breadcrumbs = [
    { name: site.ui.home, path: "/" },
    { name: site.pages.work.header.title, path: "/work" },
    { name: item.title, path: workPath(item.slug) },
  ];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(site, breadcrumbs)} />
      <SectionList
        order={copy.sections}
        sections={{
          ...shared,
          caseHero: (ctx) => <CaseHeroSection id={ctx.id} work={item} ui={site.ui} />,
          caseBrief: (ctx) => <CaseBriefSection {...ctx} work={item} copy={copy} />,
          caseProcess: (ctx) => (
            <CaseProcessSection {...ctx} work={item} title={copy.processTitle} />
          ),
          caseGallery: (ctx) => (
            <CaseGallerySection {...ctx} work={item} title={copy.galleryTitle} ui={site.ui} />
          ),
          caseResults: (ctx) => (
            <CaseResultsSection
              {...ctx}
              work={item}
              title={copy.resultsTitle}
              nextWork={nextWork}
              nextLabel={site.ui.work.nextCaseStudy}
            />
          ),
        }}
      />
    </>
  );
}
