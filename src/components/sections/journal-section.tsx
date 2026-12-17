import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { JournalFilterGrid } from "@/components/features/journal-filter-grid";
import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/primitives/container";
import { SmartImage } from "@/components/primitives/image";
import { Section } from "@/components/primitives/section";
import { journalPath } from "@/lib/routes";
import type { JournalPost, Link as LinkType, SectionCopy, UiStrings } from "@/lib/schema";

import { SectionHeader } from "./section-header";
import type { SectionBaseProps } from "./types";

export function JournalSection({
  id,
  tone = "default",
  copy,
  posts,
  ui,
  viewAll,
}: SectionBaseProps & {
  copy: SectionCopy;
  posts: JournalPost[];
  ui: UiStrings;
  viewAll?: LinkType;
}) {
  if (posts.length === 0) return null;

  return (
    <Section aria-labelledby={id} tone={tone}>
      <SectionHeader id={id} copy={copy} viewAll={viewAll} />
      <Reveal>
        <div className="grid gap-x-10 gap-y-14 md:grid-cols-3">
          {posts.slice(0, 3).map((post) => (
            <article
              key={post.slug}
              className="group flex flex-col"
            >
              <Link
                href={journalPath(post.slug)}
                data-cursor={ui.cursorLabels.read}
                className="relative block aspect-[4/3] overflow-hidden bg-muted"
              >
                <SmartImage
                  image={post.cover}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="wt-zoom h-full w-full object-cover"
                />
              </Link>
              <div className="flex flex-1 flex-col justify-between gap-5 pt-6">
                <div>
                  <div className="flex items-center justify-between text-xs tracking-[0.22em] uppercase text-muted-foreground">
                    <span className="text-primary">{post.categoryLabel}</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="mt-3 text-2xl leading-snug md:text-3xl">
                    <Link href={journalPath(post.slug)} className="wt-underline">
                      {post.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
                </div>
                <div className="flex items-center justify-between border-t border-border pt-4">
                  <span className="text-xs text-muted-foreground">{post.publishedAt}</span>
                  <Link
                    href={journalPath(post.slug)}
                    className="inline-flex min-h-10 items-center gap-1.5 text-xs tracking-[0.22em] uppercase hover:text-primary"
                  >
                    <span>{ui.journal.readArticle}</span>
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}

export function JournalGridSection({
  id,
  tone = "default",
  posts,
  ui,
}: SectionBaseProps & {
  posts: JournalPost[];
  ui: UiStrings;
}) {
  return (
    <Section aria-labelledby={id} tone={tone}>
      <JournalFilterGrid
        posts={posts}
        allLabel={ui.journal.allCategories}
        readLabel={ui.journal.readArticle}
        cursorLabel={ui.cursorLabels.read}
      />
    </Section>
  );
}

export function JournalArticleSection({
  id,
  post,
  ui,
}: {
  id: string;
  post: JournalPost;
  ui: UiStrings;
}) {
  return (
    <article aria-labelledby={id} className="pt-8 pb-section md:pt-12">
      <Container size="narrow">
        <Link
          href="/journal"
          className="inline-flex min-h-10 items-center gap-2 text-xs tracking-[0.22em] uppercase text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" aria-hidden="true" />
          <span>{ui.backToJournal}</span>
        </Link>

        <div className="mt-10 flex flex-wrap items-center gap-3 text-xs tracking-[0.22em] uppercase text-muted-foreground">
          <span className="text-primary">{post.categoryLabel}</span>
          <span>/</span>
          <span>{post.publishedAt}</span>
          <span>/</span>
          <span>{post.readTime}</span>
        </div>

        <h1
          id={id}
          className="mt-6 text-4xl leading-[1.08] sm:text-6xl"
        >
          {post.title}
        </h1>

        <p className="mt-6 text-sm text-muted-foreground">
          {ui.journal.byLabel} <span className="text-foreground">{post.author}</span> —{" "}
          {post.authorRole}
        </p>

        <div className="mt-12 overflow-hidden bg-muted">
          <SmartImage
            image={post.cover}
            preload
            sizes="(max-width: 768px) 100vw, 768px"
            className="aspect-[3/2] w-full object-cover"
          />
        </div>

        <div className="mt-14 space-y-12">
          {post.body.map((block, idx) => (
            <section key={idx} className="space-y-4">
              {block.heading ? (
                <h2 className="text-3xl md:text-4xl">{block.heading}</h2>
              ) : null}
              {block.paragraphs.map((p, pIdx) => (
                <p key={pIdx} className="text-lg leading-[1.8] text-foreground/90">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap gap-x-6 gap-y-2 border-t border-border pt-8">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs tracking-[0.22em] text-muted-foreground uppercase"
            >
              {tag}
            </span>
          ))}
        </div>
      </Container>
    </article>
  );
}

export function RelatedArticlesSection({
  id,
  tone = "surface",
  posts,
  ui,
}: SectionBaseProps & {
  posts: JournalPost[];
  ui: UiStrings;
}) {
  if (posts.length === 0) return null;
  return (
    <Section aria-labelledby={id} tone={tone}>
      <SectionHeader id={id} copy={{ title: ui.journal.relatedTitle }} />
      <div className="grid gap-x-10 gap-y-12 md:grid-cols-2">
        {posts.slice(0, 2).map((post) => (
          <article key={post.slug} className="border-t border-border pt-8">
            <span className="text-xs tracking-[0.22em] text-primary uppercase">{post.categoryLabel}</span>
            <h3 className="mt-3 text-3xl">
              <Link href={journalPath(post.slug)} className="wt-underline">
                {post.title}
              </Link>
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">{post.excerpt}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
