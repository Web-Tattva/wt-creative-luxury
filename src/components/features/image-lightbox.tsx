"use client";

import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { SmartImage } from "@/components/primitives/image";
import type { ImageData } from "@/lib/schema";
import { cn } from "@/lib/utils";

export type GalleryFrame = ImageData & { caption?: string };

type ImageLightboxProps = {
  images: GalleryFrame[];
  labels: {
    openImage: string;
    previous: string;
    next: string;
    close: string;
    counterTemplate: string;
  };
  cursorLabel?: string;
  className?: string;
};

/**
 * Image lightbox (family block): an unhurried gallery (first frame full width when the
 * count is odd, natural aspect ratios, captions in small caps) that opens a full-screen,
 * keyboard-accessible viewer with prev/next.
 */
export function ImageLightbox({ images, labels, cursorLabel, className }: ImageLightboxProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const count = images.length;
  const active = activeIndex !== null ? images[activeIndex] : undefined;

  useEffect(() => {
    if (activeIndex === null) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") setActiveIndex((i) => (i === null ? 0 : (i + 1) % count));
      if (e.key === "ArrowLeft") setActiveIndex((i) => (i === null ? 0 : (i - 1 + count) % count));
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [activeIndex, count]);

  if (count === 0) return null;

  return (
    <>
      <div className={cn("grid items-start gap-x-8 gap-y-14 md:grid-cols-2 md:gap-y-20", className)}>
        {images.map((item, idx) => (
          <figure
            key={`${item.src}-${idx}`}
            className={cn("group", count % 2 === 1 && idx === 0 && "md:col-span-2", idx % 2 === 1 && "md:mt-24")}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`${labels.openImage}${item.caption ? `: ${item.caption}` : ""}`}
              data-cursor={cursorLabel ?? "VIEW"}
              className="relative block w-full cursor-pointer overflow-hidden text-left"
            >
              <div
                className="relative w-full overflow-hidden bg-muted"
                style={{ aspectRatio: `${item.width} / ${item.height}` }}
              >
                <SmartImage
                  image={item}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="wt-zoom h-full w-full object-cover"
                />
                <span className="absolute right-4 bottom-4 inline-flex size-10 items-center justify-center rounded-full bg-background/85 text-foreground opacity-0 transition-opacity duration-700 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Expand className="size-4" aria-hidden="true" />
                </span>
              </div>
            </button>
            {item.caption ? (
              <figcaption className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {item.caption}
              </figcaption>
            ) : null}
          </figure>
        ))}
      </div>

      {active !== undefined && activeIndex !== null ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.caption ?? active.alt}
          className="fixed inset-0 z-50 flex animate-in flex-col justify-between bg-black/95 p-4 text-white duration-700 fade-in md:p-8"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveIndex(null);
          }}
        >
          <div className="flex items-center justify-between gap-4">
            <span className="text-xs tracking-[0.22em] uppercase text-white/75">
              {labels.counterTemplate
                .replace("{current}", String(activeIndex + 1))
                .replace("{total}", String(count))}
            </span>
            <button
              ref={closeRef}
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label={labels.close}
              className="inline-flex min-h-10 items-center gap-2 px-2 text-xs tracking-[0.22em] text-white/85 uppercase transition-colors hover:text-white"
            >
              <X className="size-4" aria-hidden="true" />
              <span>{labels.close}</span>
            </button>
          </div>

          <div className="relative my-auto flex items-center justify-center gap-4">
            {count > 1 ? (
              <button
                type="button"
                onClick={() => setActiveIndex((activeIndex - 1 + count) % count)}
                aria-label={labels.previous}
                className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-white/30 text-white transition-colors duration-700 hover:bg-white/15"
              >
                <ChevronLeft className="size-5" aria-hidden="true" />
              </button>
            ) : null}

            <div key={activeIndex} className="max-h-[75dvh] max-w-5xl animate-in overflow-hidden duration-1000 fade-in">
              <SmartImage
                image={active}
                sizes="90vw"
                className="max-h-[75dvh] w-auto object-contain"
              />
            </div>

            {count > 1 ? (
              <button
                type="button"
                onClick={() => setActiveIndex((activeIndex + 1) % count)}
                aria-label={labels.next}
                className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-white/30 text-white transition-colors duration-700 hover:bg-white/15"
              >
                <ChevronRight className="size-5" aria-hidden="true" />
              </button>
            ) : null}
          </div>

          <p className="text-center text-sm text-white/80">{active.caption ?? active.alt}</p>
        </div>
      ) : null}
    </>
  );
}
