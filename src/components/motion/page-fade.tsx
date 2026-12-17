"use client";

import { animate } from "motion/mini";
import { useLayoutEffect, useRef, type ReactNode } from "react";

import { motionAllowed, useMotionSettings } from "./motion-provider";

// The first (server-rendered) page never fades, so LCP is untouched;
// later client-side navigations fade in slowly.
const navigation = { rendered: false };

/** Slow soft page fade (Motion `animate`), used by src/app/template.tsx. */
export function PageFade({ children }: { children: ReactNode }) {
  const { lite } = useMotionSettings();
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const first = !navigation.rendered;
    navigation.rendered = true;
    if (first || !ref.current || !motionAllowed(lite)) return;
    const controls = animate(
      ref.current,
      { opacity: [0, 1], transform: ["translateY(12px)", "translateY(0)"] },
      { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
    );
    return () => controls.stop();
  }, [lite]);

  return <div ref={ref}>{children}</div>;
}
