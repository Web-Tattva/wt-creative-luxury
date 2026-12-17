import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/features/json-ld";
import {
  JournalArticleSection,
  RelatedArticlesSection,
} from "@/components/sections/journal-section";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { getJournalPost, getJournalPosts, getPage, getSite } from "@/lib/data";
import { EMPTY_STATIC_PARAM, journalPath, slugParams } from "@/lib/routes";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

export const dynamicParams = false;

export async function generateStaticParams() {
  const posts = await getJournalPosts();
  return slugParams(posts.map((p) => p.slug));
}

export async function generateMetadata({
  params,
}: PageProps<"/journal/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  if (slug === EMPTY_STATIC_PARAM) return {};
  const [site, post] = await Promise.all([getSite(), getJournalPost(slug)]);
  if (!post) return {};
  return pageMetadata(site, {
    path: journalPath(post.slug),
    title: post.seo?.title ?? post.title,
    description: post.seo?.description ?? post.excerpt,
  });
}

export default async function JournalArticlePage({ params }: PageProps<"/journal/[slug]">) {
  const { slug } = await params;
  if (slug === EMPTY_STATIC_PARAM) notFound();

  const [site, journalPage, allPosts, post, shared] = await Promise.all([
    getSite(),
    getPage("journal"),
    getJournalPosts(),
    getJournalPost(slug),
    sharedSections(),
  ]);
  if (!post) notFound();

  const related = allPosts.filter((p) => p.slug !== post.slug);
  const breadcrumbs = [
    { name: site.ui.home, path: "/" },
    { name: journalPage.header.title, path: "/journal" },
    { name: post.title, path: journalPath(post.slug) },
  ];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(site, breadcrumbs)} />
      <SectionList
        order={journalPage.article.sections}
        sections={{
          ...shared,
          articleBody: (ctx) => <JournalArticleSection id={ctx.id} post={post} ui={site.ui} />,
          relatedArticles: (ctx) => (
            <RelatedArticlesSection {...ctx} posts={related} ui={site.ui} />
          ),
        }}
      />
    </>
  );
}
