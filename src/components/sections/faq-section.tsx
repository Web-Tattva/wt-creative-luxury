import { ChevronDown } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/primitives/section";
import type { Faq, Link, SectionCopy } from "@/lib/schema";

import { SectionHeader } from "./section-header";
import type { SectionBaseProps } from "./types";

type FaqSectionProps = SectionBaseProps & {
  copy?: SectionCopy;
  faqs: Faq[];
  limit?: number;
  viewAll?: Link;
};

/**
 * Native <details> accordion: zero JS, fully accessible; answers fade in slowly.
 */
export function FaqSection({
  id,
  tone = "default",
  copy,
  faqs,
  limit,
  viewAll,
}: FaqSectionProps) {
  const shown = limit ? faqs.slice(0, limit) : faqs;
  if (shown.length === 0) return null;

  return (
    <Section aria-labelledby={copy ? id : undefined} tone={tone} containerSize="narrow">
      {copy ? <SectionHeader id={id} copy={copy} viewAll={viewAll} /> : null}
      <Reveal>
        <div className="border-t border-border">
          {shown.map((item) => (
            <details key={item.question} className="group border-b border-border py-7">
              <summary className="flex min-h-10 cursor-pointer list-none items-center justify-between gap-6 font-heading text-2xl leading-snug marker:content-none md:text-[1.7rem]">
                <span>{item.question}</span>
                <ChevronDown
                  className="size-5 shrink-0 text-muted-foreground transition-transform duration-700 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="mt-4 max-w-2xl pr-8 text-base leading-relaxed text-muted-foreground animate-in fade-in duration-1000">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
