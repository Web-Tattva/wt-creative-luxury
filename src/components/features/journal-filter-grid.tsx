"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { SmartImage } from "@/components/primitives/image";
import { journalPath } from "@/lib/routes";
import type { JournalPost } from "@/lib/schema";
import { cn } from "@/lib/utils";

type JournalFilterGridProps = {
  posts: JournalPost[];
  allLabel: string;
  readLabel: string;
  cursorLabel?: string;
};

export function JournalFilterGrid({
  posts,
  allLabel,
  readLabel,
  cursorLabel,
}: JournalFilterGridProps) {
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = Array.from(
    new Map(posts.map((p) => [p.category, p.categoryLabel])).entries(),
  );
  const visible =
    activeCategory === "all" ? posts : posts.filter((p) => p.category === activeCategory);

  return (
    <div className="space-y-14">
      {categories.length > 1 ? (
        <div role="group" aria-label={allLabel} className="flex flex-wrap gap-x-8 gap-y-2 border-b border-border">
          <button
            type="button"
            aria-pressed={activeCategory === "all"}
            onClick={() => setActiveCategory("all")}
            className={cn(
              "-mb-px min-h-12 cursor-pointer border-b py-3 text-xs tracking-[0.22em] uppercase transition-colors duration-700",
              activeCategory === "all"
                ? "border-foreground text-foreground"
                : "border-transparent text-muted-foreground hover:text-foreground",
            )}
          >
            {allLabel}
          </button>
          {categories.map(([slug, label]) => (
            <button
              key={slug}
              type="button"
              aria-pressed={activeCategory === slug}
              onClick={() => setActiveCategory(slug)}
              className={cn(
                "-mb-px min-h-12 cursor-pointer border-b py-3 text-xs tracking-[0.22em] uppercase transition-colors duration-700",
                activeCategory === slug
                  ? "border-foreground text-foreground"
                  : "border-transparent text-muted-foreground hover:text-foreground",
              )}
            >
              {label}
            </button>
          ))}
        </div>
      ) : null}

      <div key={activeCategory} className="grid animate-in gap-x-10 gap-y-14 duration-1000 fade-in md:grid-cols-2 lg:grid-cols-3">
        {visible.map((post) => (
          <article
            key={post.slug}
            className="group flex flex-col"
          >
            <Link
              href={journalPath(post.slug)}
              data-cursor={cursorLabel ?? "READ"}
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
                <div className="flex items-center justify-between gap-2 text-xs tracking-[0.22em] uppercase text-muted-foreground">
                  <span className="text-primary">{post.categoryLabel}</span>
                  <span>{post.readTime}</span>
                </div>
                <h3 className="mt-3 text-2xl leading-snug md:text-3xl">
                  <Link href={journalPath(post.slug)} className="wt-underline">
                    {post.title}
                  </Link>
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {post.excerpt}
                </p>
              </div>
              <div className="flex items-center justify-between border-t border-border pt-4">
                <span className="text-xs text-muted-foreground">{post.publishedAt}</span>
                <Link
                  href={journalPath(post.slug)}
                  className="inline-flex min-h-10 items-center gap-1.5 text-xs tracking-[0.22em] uppercase hover:text-primary"
                >
                  <span>{readLabel}</span>
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
