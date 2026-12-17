import { Reveal } from "@/components/motion/reveal";
import { Icon } from "@/components/primitives/icon";
import { Section } from "@/components/primitives/section";
import type { ProcessStep, SectionCopy } from "@/lib/schema";

import { SectionHeader } from "./section-header";
import type { SectionBaseProps } from "./types";

type ProcessSectionProps = SectionBaseProps & {
  copy: SectionCopy;
  steps: ProcessStep[];
};

/**
 * Process timeline (family block): a vertical hairline rail on mobile and a
 * horizontal one from md up, with a numbered node per stage and its deliverable.
 */
export function ProcessSection({ id, tone = "default", copy, steps }: ProcessSectionProps) {
  if (steps.length === 0) return null;
  return (
    <Section aria-labelledby={id} tone={tone}>
      <SectionHeader id={id} copy={copy} />
      <ol className="relative grid gap-12 border-l border-border pl-8 md:grid-cols-2 md:border-l-0 md:pl-0 lg:grid-cols-4 lg:gap-10">
        <span className="absolute top-[1.15rem] right-0 left-0 hidden h-px bg-border lg:block" aria-hidden="true" />
        {steps.map((step, i) => (
          <li key={step.step} className="relative">
            <Reveal delay={i * 0.15}>
              <span className="absolute top-1 -left-[2.55rem] flex size-5 items-center justify-center rounded-full border border-primary bg-background md:static md:size-auto md:justify-start md:border-0 md:bg-transparent">
                <span className="size-1.5 rounded-full bg-primary md:hidden" aria-hidden="true" />
              </span>
              <div className="flex items-center gap-4">
                <span className="relative hidden size-9 items-center justify-center rounded-full border border-primary bg-background text-primary md:inline-flex">
                  <Icon name={step.icon} className="size-4" />
                </span>
                <span className="font-heading text-lg text-primary italic">{step.step}</span>
              </div>
              <h3 className="mt-5 text-3xl">{step.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{step.description}</p>
              <p className="mt-5 text-xs tracking-[0.22em] uppercase">{step.deliverable}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
