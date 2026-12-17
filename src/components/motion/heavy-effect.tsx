"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type ReactNode } from "react";

import type { HeroSlideshowProps } from "./effects/hero-slideshow";
import { useMotionSettings } from "./motion-provider";

const EFFECTS = {
  heroSlideshow: dynamic(() => import("./effects/hero-slideshow").then((m) => m.HeroSlideshow), {
    ssr: false,
  }),
};

type EffectProps = {
  heroSlideshow: HeroSlideshowProps;
};

type HeavyEffectProps<K extends keyof typeof EFFECTS> = {
  effect: K;
  props: EffectProps[K];
  poster: ReactNode;
  className?: string;
};

/**
 * Gate for heavy effects (hero crossfade slideshow, ambient video, scroll scrub).
 * Renders the static `poster` first; only loads the effect chunk when
 * lite is off, prefers-reduced-motion is off, saveData is off, and near viewport.
 * The effect chunk is requested after the browser is idle, so it never competes with LCP.
 */
export function HeavyEffect<K extends keyof typeof EFFECTS>({
  effect,
  props,
  poster,
  className,
}: HeavyEffectProps<K>) {
  const { lite } = useMotionSettings();
  const ref = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (lite) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (connection?.saveData) return;
    const el = ref.current;
    if (!el) return;
    let idle: number | ReturnType<typeof setTimeout> = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          observer.disconnect();
          const run = () => setEnabled(true);
          idle =
            typeof window.requestIdleCallback === "function"
              ? window.requestIdleCallback(run, { timeout: 4000 })
              : globalThis.setTimeout(run, 2500);
        }
      },
      { rootMargin: "200px" },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      if (typeof window.cancelIdleCallback === "function") window.cancelIdleCallback(idle as number);
      globalThis.clearTimeout(idle);
    };
  }, [lite]);

  const Effect = EFFECTS[effect] as React.ComponentType<EffectProps[K]>;
  return (
    <div ref={ref} className={className}>
      {enabled ? <Effect {...props} /> : poster}
    </div>
  );
}
