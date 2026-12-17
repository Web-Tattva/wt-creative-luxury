"use client";

import { animate } from "motion/mini";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

import { motionAllowed, useMotionSettings } from "./motion-provider";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * One IntersectionObserver for every <Reveal> on the page. Re-scans after each
 * client-side navigation. Mounted once in the root layout.
 */
export function RevealController() {
  const { lite } = useMotionSettings();
  const pathname = usePathname();

  useEffect(() => {
    const pending = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-revealed])"));
    const show = (el: HTMLElement) => el.setAttribute("data-revealed", "");

    if (!motionAllowed(lite) || !("IntersectionObserver" in window)) {
      pending.forEach(show);
      return;
    }

    const timers: number[] = [];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          observer.unobserve(el);
          const delay = Number(el.dataset.revealDelay ?? 0) * 1000;
          timers.push(
            window.setTimeout(() => {
              show(el);
              animate(
                el,
                { opacity: [0, 1], transform: ["translateY(24px)", "translateY(0)"] },
                { duration: 1.2, ease: EASE },
              );
            }, delay),
          );
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    pending.forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      timers.forEach((t) => window.clearTimeout(t));
      pending.forEach(show);
    };
  }, [lite, pathname]);

  return null;
}
