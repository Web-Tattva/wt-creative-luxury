import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/primitives/container";
import { SmartLink } from "@/components/primitives/smart-link";
import type { Site } from "@/lib/schema";
import { cn } from "@/lib/utils";

import type { SectionBaseProps } from "./types";

type CtaSectionProps = SectionBaseProps & {
  copy: Site["blocks"]["cta"];
  externalLabel: string;
};

/** Closing invitation: centred serif statement on a hairline, one solid and one text link. */
export function CtaSection({ id, tone = "default", copy, externalLabel }: CtaSectionProps) {
  return (
    <section aria-labelledby={id} className={cn("py-section", tone === "surface" && "bg-surface")}>
      <Container>
        <Reveal className="mx-auto max-w-4xl border-t border-border pt-section-sm text-center">
          {copy.eyebrow ? (
            <p className="text-xs tracking-[0.28em] text-primary uppercase">{copy.eyebrow}</p>
          ) : null}
          <h2 id={id} className="mt-6 text-4xl leading-[1.08] sm:text-6xl md:text-7xl">
            {copy.title}
          </h2>
          {copy.subtitle ? (
            <p className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
              {copy.subtitle}
            </p>
          ) : null}
          <div className="mt-11 flex flex-wrap items-center justify-center gap-x-10 gap-y-5">
            <SmartLink
              href={copy.primary.href}
              externalLabel={externalLabel}
              className="inline-flex min-h-12 items-center bg-foreground px-8 text-xs tracking-[0.22em] text-background uppercase transition-colors duration-700 hover:bg-primary hover:text-primary-foreground"
            >
              {copy.primary.label}
            </SmartLink>
            {copy.secondary ? (
              <SmartLink
                href={copy.secondary.href}
                externalLabel={externalLabel}
                className="wt-underline inline-flex min-h-10 items-center text-xs tracking-[0.22em] uppercase"
              >
                {copy.secondary.label}
              </SmartLink>
            ) : null}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
