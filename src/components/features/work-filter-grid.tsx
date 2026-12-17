"use client";

import Link from "next/link";
import { useState } from "react";

import { Image } from "@/components/primitives/image";
import { Badge } from "@/components/ui/badge";
import { workPath } from "@/lib/routes";
import type { WorkItem } from "@/lib/schema";
import { cn } from "@/lib/utils";

type WorkFilterGridProps = {
  items: WorkItem[];
  allLabel: string;
  viewLabel: string;
  emptyState: string;
  sampleLabel: string;
  cursorLabel?: string;
  showFilters?: boolean;
};

/**
 * Filterable portfolio (family block) with project hover previews.
 * - Filters are quiet text tabs; the grid crossfades slowly on change.
 * - Two staggered columns of tall images; on hover (or keyboard focus) the image
 *   drifts in slowly and a veil reveals the summary and the headline figure.
 */
export function WorkFilterGrid({
  items,
  allLabel,
  viewLabel,
  emptyState,
  sampleLabel,
  cursorLabel,
  showFilters = true,
}: WorkFilterGridProps) {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const categories = Array.from(new Map(items.map((item) => [item.category, item.categoryLabel])).entries());
  const visible = activeCategory === "all" ? items : items.filter((item) => item.category === activeCategory);
  const filters: [string, string][] = [["all", allLabel], ...categories];

  return (
    <div>
      {showFilters && categories.length > 1 ? (
        <div role="group" aria-label={allLabel} className="mb-14 flex flex-wrap gap-x-8 gap-y-2 border-b border-border">
          {filters.map(([slug, label]) => {
            const active = activeCategory === slug;
            return (
              <button
                key={slug}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveCategory(slug)}
                className={cn(
                  "-mb-px min-h-12 cursor-pointer border-b py-3 text-xs tracking-[0.22em] uppercase transition-colors duration-700",
                  active
                    ? "border-foreground text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground",
                )}
              >
                {label}
              </button>
            );
          })}
        </div>
      ) : null}

      {visible.length === 0 ? (
        <p className="py-16 text-center text-muted-foreground">{emptyState}</p>
      ) : (
        <div key={activeCategory} className="grid animate-in gap-x-10 gap-y-16 duration-1000 fade-in md:grid-cols-2 md:gap-y-24 lg:gap-x-16">
          {visible.map((item, idx) => {
            const metric = item.metrics[0];
            return (
              <article key={item.slug} className={cn("group relative", idx % 2 === 1 && "md:mt-32")}>
                <Link
                  href={workPath(item.slug)}
                  data-cursor={cursorLabel}
                  aria-label={`${viewLabel}: ${item.title}`}
                  className="relative block overflow-hidden bg-muted"
                >
                  <div className="relative aspect-[4/5] w-full">
                    <Image
                      image={item.cover}
                      sizes="(max-width: 768px) 100vw, 45vw"
                      className="wt-zoom h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/75 via-black/25 to-transparent p-6 text-white opacity-0 transition-opacity duration-1000 ease-brand group-hover:opacity-100 group-focus-visible:opacity-100 md:p-8">
                      {metric ? (
                        <p className="font-heading text-4xl">
                          {metric.value}
                          <span className="ml-3 align-middle text-xs tracking-[0.22em] text-white/80 uppercase">
                            {metric.label}
                          </span>
                        </p>
                      ) : null}
                      <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/90">{item.summary}</p>
                    </div>
                  </div>
                </Link>
                <div className="mt-6 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs tracking-[0.22em] text-muted-foreground uppercase">
                      {item.categoryLabel} · {item.year}
                    </p>
                    <h3 className="mt-2 text-2xl leading-snug md:text-3xl">
                      <Link href={workPath(item.slug)} className="wt-underline" tabIndex={-1}>
                        {item.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground">{item.client}</p>
                  </div>
                  {item.sample ? (
                    <Badge variant="outline" className="mt-0.5 shrink-0 text-[10px] uppercase">
                      {sampleLabel}
                    </Badge>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
