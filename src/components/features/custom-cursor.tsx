"use client";

import { useEffect, useRef, useState } from "react";

import { useMotionSettings } from "@/components/motion/motion-provider";
import { cn } from "@/lib/utils";

/**
 * Optional custom cursor (family block, `features.customCursor`): over elements with
 * `data-cursor="..."` a soft translucent disc with the label ("View", "Play", "Read")
 * eases after the pointer. Pointer-fine devices only; off under `features.lite`
 * and prefers-reduced-motion. The native cursor stays visible (no accessibility cost).
 */
export function CustomCursor({ enabled }: { enabled: boolean }) {
  const { lite } = useMotionSettings();
  const [active, setActive] = useState(false);
  const [label, setLabel] = useState("");
  const discRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enabled || lite) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    let raf = 0;
    let x = -200;
    let y = -200;
    let cx = -200;
    let cy = -200;

    const tick = () => {
      cx += (x - cx) * 0.14;
      cy += (y - cy) * 0.14;
      if (discRef.current) discRef.current.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`;
      raf = Math.abs(x - cx) + Math.abs(y - cy) > 0.3 ? requestAnimationFrame(tick) : 0;
    };

    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (cx < -100) {
        cx = x;
        cy = y;
      }
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-cursor]");
      const next = target?.dataset.cursor ?? "";
      setActive(Boolean(next));
      if (next) setLabel(next);
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onLeave = () => setActive(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [enabled, lite]);

  if (!enabled || lite) return null;

  return (
    <div
      ref={discRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-50 hidden md:block"
      style={{ transform: "translate3d(-200px, -200px, 0)" }}
    >
      <div
        className={cn(
          "flex size-24 items-center justify-center rounded-full bg-background/80 text-[11px] tracking-[0.22em] text-foreground uppercase transition-[opacity,scale] duration-700 ease-brand",
          active ? "scale-100 opacity-100" : "scale-50 opacity-0",
        )}
      >
        {label}
      </div>
    </div>
  );
}
