import type { ClientItem } from "@/lib/schema";
import { cn } from "@/lib/utils";

type ClientMarqueeProps = {
  clients: ClientItem[];
  sampleLabel: string;
  className?: string;
};

/**
 * Client logo marquee (family block). Clients are set as serif wordmarks (swap in
 * logo images per niche if needed). Slow CSS loop that pauses on hover/focus and
 * becomes a centred static wrap under `features.lite` or prefers-reduced-motion.
 */
export function ClientMarquee({ clients, sampleLabel, className }: ClientMarqueeProps) {
  if (clients.length === 0) return null;
  return (
    <div className={cn("wt-marquee-group overflow-hidden border-y border-border py-8", className)}>
      <ul className="wt-marquee-track items-center">
        {[0, 1].map((dup) =>
          clients.map((client, idx) => (
            <li
              key={`${dup}-${client.name}-${idx}`}
              aria-hidden={dup === 1 || undefined}
              className={cn(
                "flex shrink-0 flex-col items-center px-10 text-center md:px-14",
                dup === 1 && "motion-reduce:hidden [[data-lite='true']_&]:hidden",
              )}
            >
              <span className="font-heading text-2xl whitespace-nowrap md:text-3xl">{client.name}</span>
              <span className="mt-1 text-[0.7rem] tracking-[0.22em] whitespace-nowrap text-muted-foreground uppercase">
                {client.sector}
                {client.sample ? <span className="sr-only"> ({sampleLabel})</span> : null}
              </span>
            </li>
          )),
        )}
      </ul>
    </div>
  );
}
