import type { MetadataRoute } from "next";

import { getJournalPosts, getLegalPages, getServices, getSite, getWork } from "@/lib/data";
import { journalPath, servicePath, STATIC_ROUTES, workPath } from "@/lib/routes";
import { absoluteUrl } from "@/lib/site-utils";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [site, services, work, posts, legalPages] = await Promise.all([
    getSite(),
    getServices(),
    getWork(),
    getJournalPosts(),
    getLegalPages(),
  ]);
  if (site.seo.noindex) return [];

  const lastModified = new Date();
  return [
    ...STATIC_ROUTES.map((path) => ({
      url: absoluteUrl(site, path),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 1 : 0.8,
    })),
    ...work.map((item) => ({
      url: absoluteUrl(site, workPath(item.slug)),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...services.map((service) => ({
      url: absoluteUrl(site, servicePath(service.slug)),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...posts.map((post) => ({
      url: absoluteUrl(site, journalPath(post.slug)),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...legalPages.map((page) => ({
      url: absoluteUrl(site, `/legal/${page.slug}`),
      lastModified,
      changeFrequency: "yearly" as const,
      priority: 0.2,
    })),
  ];
}
