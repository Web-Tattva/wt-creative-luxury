"use client";

import { Play, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Image } from "@/components/primitives/image";
import type { ImageData } from "@/lib/schema";
import { cn } from "@/lib/utils";

type VideoLightboxProps = {
  title: string;
  duration: string;
  caption: string;
  poster: ImageData;
  videoId?: string;
  playLabel: string;
  closeLabel: string;
  durationLabel: string;
  cursorLabel?: string;
  className?: string;
};

/**
 * Video lightbox (family block). A large, quiet poster with a thin play ring;
 * clicking opens an accessible modal that fades in slowly and only then loads
 * the YouTube (nocookie) embed. Without a video id the modal shows the poster and caption.
 */
export function VideoLightbox({
  title,
  duration,
  caption,
  poster,
  videoId,
  playLabel,
  closeLabel,
  durationLabel,
  cursorLabel,
  className,
}: VideoLightboxProps) {
  const [open, setOpen] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const trigger = triggerRef.current;
    closeBtnRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "Tab") {
        e.preventDefault();
        closeBtnRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      trigger?.focus();
    };
  }, [open]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`${playLabel}: ${title}`}
        data-cursor={cursorLabel}
        className={cn("group relative block w-full cursor-pointer overflow-hidden bg-muted text-left", className)}
      >
        <div className="relative aspect-[4/5] w-full sm:aspect-video">
          <Image
            image={poster}
            sizes="100vw"
            className="wt-zoom h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-black/30 transition-colors duration-1000 group-hover:bg-black/40" />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="inline-flex size-20 items-center justify-center rounded-full border border-white/70 text-white transition-transform duration-1000 ease-brand group-hover:scale-110 md:size-28">
              <Play className="ml-1 size-6 fill-current md:size-7" aria-hidden="true" />
            </span>
          </div>
          <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-6 text-white md:p-10">
            <p className="max-w-md text-sm leading-relaxed text-white/90 md:text-base">{caption}</p>
            <p className="text-xs tracking-[0.22em] text-white/80 uppercase">
              <span className="sr-only">{durationLabel} </span>
              {duration}
            </p>
          </div>
        </div>
      </button>

      {open ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          className="fixed inset-0 z-50 flex animate-in items-center justify-center bg-black/92 p-4 duration-700 fade-in md:p-10"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <div className="w-full max-w-6xl">
            <div className="mb-4 flex items-center justify-between gap-4 text-white">
              <p className="font-heading text-xl md:text-2xl">{title}</p>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex min-h-10 items-center gap-2 px-2 text-xs tracking-[0.22em] text-white/85 uppercase transition-colors hover:text-white"
              >
                <X className="size-4" aria-hidden="true" />
                <span>{closeLabel}</span>
              </button>
            </div>
            <div className="aspect-video w-full overflow-hidden bg-black">
              {videoId ? (
                <iframe
                  title={title}
                  src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
                  allow="autoplay; encrypted-media; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full"
                />
              ) : (
                <div className="relative flex h-full w-full items-center justify-center">
                  <Image image={poster} sizes="90vw" className="h-full w-full object-cover opacity-60" />
                  <p className="absolute max-w-md px-6 text-center text-white">{caption}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
