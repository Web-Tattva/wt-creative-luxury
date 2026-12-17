import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Stagger offset in seconds (e.g. index * 0.12 for a grid). */
  delay?: number;
};

/**
 * Minimal Luxury soft fade: marks content for <RevealController>, which fades it up
 * 24px over 1.2s (Motion `animate`, WAAPI) the first time it enters the viewport.
 * Server component, no JS of its own.
 *
 * - Content is only hidden once JS is running (html.wt-js), so it never vanishes without JS.
 * - `features.lite` and prefers-reduced-motion: no hiding, no animation.
 * - Do NOT wrap above-the-fold content (hero, page header) so LCP is never delayed.
 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  return (
    <div className={className} data-reveal="" data-reveal-delay={delay || undefined}>
      {children}
    </div>
  );
}
