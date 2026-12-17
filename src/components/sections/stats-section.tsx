import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/primitives/section";
import { Badge } from "@/components/ui/badge";
import type { SectionCopy, Stat } from "@/lib/schema";

import { SectionHeader } from "./section-header";
import type { SectionBaseProps } from "./types";

type StatsSectionProps = SectionBaseProps & {
  copy: SectionCopy;
  stats: Stat[];
  sampleLabel: string;
};

/** Large light serif figures separated by hairlines; each fades in a beat after the last. */
export function StatsSection({ id, tone = "default", copy, stats, sampleLabel }: StatsSectionProps) {
  if (stats.length === 0) return null;
  return (
    <Section aria-labelledby={id} tone={tone}>
      <SectionHeader id={id} copy={copy} />
      <dl className="grid gap-y-12 border-t border-border pt-12 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-border">
        {stats.map((stat, i) => (
          <Reveal key={stat.label} delay={i * 0.12} className="lg:px-8 lg:first:pl-0">
            <dd className="font-heading text-6xl leading-none font-light md:text-7xl">{stat.value}</dd>
            <dt className="mt-5 text-xs tracking-[0.22em] uppercase">{stat.label}</dt>
            {stat.detail ? <p className="mt-2 text-sm text-muted-foreground">{stat.detail}</p> : null}
            {stat.sample ? (
              <Badge variant="outline" className="mt-4 text-[10px] uppercase">
                {sampleLabel}
              </Badge>
            ) : null}
          </Reveal>
        ))}
      </dl>
    </Section>
  );
}
