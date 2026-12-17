import type { Metadata } from "next";

import { HeroSection } from "@/components/sections/hero-section";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { ShowreelSection } from "@/components/sections/showreel-section";
import { getPage, getSite } from "@/lib/data";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const [site, page] = await Promise.all([getSite(), getPage("home")]);
  return pageMetadata(site, { path: "/", title: page.seo.title, description: page.seo.description });
}

export default async function HomePage() {
  const [site, page, shared] = await Promise.all([
    getSite(),
    getPage("home"),
    sharedSections(),
  ]);

  return (
    <SectionList
      order={page.sections}
      sections={{
        ...shared,
        hero: (ctx) => (
          <HeroSection id={ctx.id} hero={page.hero} ui={site.ui} />
        ),
        showreel: (ctx) => (
          <ShowreelSection
            {...ctx}
            showreel={page.hero.showreel}
            videoId={site.youtube.featuredVideoId}
            ui={site.ui}
          />
        ),
      }}
    />
  );
}
