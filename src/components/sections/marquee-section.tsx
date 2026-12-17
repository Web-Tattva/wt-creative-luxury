import { cn } from "@/lib/utils";

import type { SectionBaseProps } from "./types";

type MarqueeSectionProps = SectionBaseProps & {
  items: string[];
};

/**
 * Slow word marquee (CSS only, 60s loop). Pauses on hover; becomes a centred,
 * static wrap under `features.lite` or prefers-reduced-motion.
 */
export function MarqueeSection({ id, tone = "default", items }: MarqueeSectionProps) {
  if (items.length === 0) return null;
  return (
    <section
      aria-label={items.join(", ")}
      id={id}
      className={cn("overflow-hidden py-10 md:py-14", tone === "surface" && "bg-surface")}
    >
      <div className="wt-marquee-group select-none" aria-hidden="true">
        <div className="wt-marquee-track items-center">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              className={cn(
                "flex shrink-0 items-center",
                dup === 1 && "motion-reduce:hidden [[data-lite='true']_&]:hidden",
              )}
            >
              {items.map((item, idx) => (
                <span key={`${dup}-${idx}`} className="inline-flex items-center gap-10 px-5 md:gap-14 md:px-7">
                  <span className="font-heading text-3xl text-foreground/80 italic md:text-5xl">{item}</span>
                  <span className="size-1.5 rounded-full bg-primary/60" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
