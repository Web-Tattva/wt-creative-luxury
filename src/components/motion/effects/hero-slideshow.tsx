"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";

import { Image } from "@/components/primitives/image";
import type { ImageData } from "@/lib/schema";
import { fillTemplate } from "@/lib/template";

export type HeroSlideshowProps = {
  slides: (ImageData & { caption?: string })[];
  seconds: number;
  labels: { label: string; pause: string; play: string; counterTemplate: string };
};

/**
 * Minimal Luxury signature: large full-bleed images that crossfade over 2.4s,
 * each drifting very slowly while it is on screen. Loaded only through
 * <HeavyEffect>, so lite / reduced-motion / data-saver visitors see the static
 * first slide. Has a pause control (WCAG 2.2.2) and pauses while the tab is hidden.
 *
 * The first slide is NOT rendered here: HeroSection keeps the server-rendered first
 * image underneath (it is the LCP element) and this layer only fades later slides
 * in over it. Showing slide 1 again = fading every overlay out.
 */
export function HeroSlideshow({ slides, seconds, labels }: HeroSlideshowProps) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  // Only mount images that have been shown or are next, so the first view stays light.
  const [loaded, setLoaded] = useState(() => Math.min(2, slides.length));

  useEffect(() => {
    if (!playing || slides.length < 2) return;
    const id = window.setInterval(() => {
      if (document.hidden) return;
      setActive((i) => {
        const next = (i + 1) % slides.length;
        setLoaded((n) => Math.max(n, Math.min(next + 2, slides.length)));
        return next;
      });
    }, seconds * 1000);
    return () => window.clearInterval(id);
  }, [playing, seconds, slides.length]);

  const current = slides[active];

  return (
    <div className="absolute inset-0" role="group" aria-roledescription="carousel" aria-label={labels.label}>
      {slides.slice(0, loaded).map((slide, i) => {
        if (i === 0) return null;
        return (
          <div
            key={slide.src}
            className="absolute inset-0 overflow-hidden transition-opacity duration-[2400ms] ease-in-out starting:opacity-0"
            style={{ opacity: i === active ? 1 : 0 }}
            aria-hidden={i !== active}
          >
            <Image
              image={slide}
              sizes="100vw"
              noPlaceholder
              className={`h-full w-full object-cover ${i === active ? "wt-drift" : ""}`}
            />
          </div>
        );
      })}
      {slides.length > 1 ? (
        <div className="absolute right-[var(--wt-gutter)] bottom-6 z-10 flex items-center gap-4 text-white md:bottom-10">
          {current?.caption ? (
            <p className="hidden text-xs tracking-[0.2em] uppercase text-white/80 sm:block" aria-live="polite">
              {current.caption}
            </p>
          ) : null}
          <span className="text-xs tabular-nums tracking-[0.2em] text-white/80">
            {fillTemplate(labels.counterTemplate, {
              current: String(active + 1).padStart(2, "0"),
              total: String(slides.length).padStart(2, "0"),
            })}
          </span>
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? labels.pause : labels.play}
            className="inline-flex size-10 items-center justify-center rounded-full border border-white/40 text-white transition-colors duration-500 hover:bg-white/15"
          >
            {playing ? <Pause className="size-3.5" aria-hidden="true" /> : <Play className="size-3.5" aria-hidden="true" />}
          </button>
        </div>
      ) : null}
    </div>
  );
}
