import { Reveal } from "@/components/motion/reveal";
import { Image } from "@/components/primitives/image";
import { Section } from "@/components/primitives/section";
import { Badge } from "@/components/ui/badge";
import type { SectionCopy, TeamMember } from "@/lib/schema";

import { SectionHeader } from "./section-header";
import type { SectionBaseProps } from "./types";

type TeamSectionProps = SectionBaseProps & {
  copy: SectionCopy;
  team: TeamMember[];
  sampleLabel: string;
};

export function TeamSection({
  id,
  tone = "default",
  copy,
  team,
  sampleLabel,
}: TeamSectionProps) {
  if (team.length === 0) return null;

  return (
    <Section aria-labelledby={id} tone={tone}>
      <SectionHeader id={id} copy={copy} />
      <div className="grid gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
        {team.map((member, i) => (
          <Reveal key={member.name} delay={(i % 3) * 0.12} className={i % 3 === 1 ? "lg:mt-20" : undefined}>
            <article className="group">
              {member.image ? (
                <div className="aspect-[4/5] overflow-hidden bg-muted">
                  <Image
                    image={member.image}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="wt-zoom h-full w-full object-cover"
                  />
                </div>
              ) : null}
              <div className="mt-6 flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-3xl">{member.name}</h3>
                  <p className="mt-2 text-xs tracking-[0.22em] text-primary uppercase">{member.role}</p>
                </div>
                {member.sample ? (
                  <Badge variant="outline" className="shrink-0 text-[10px] uppercase">
                    {sampleLabel}
                  </Badge>
                ) : null}
              </div>
              {member.bio ? <p className="mt-4 leading-relaxed text-muted-foreground">{member.bio}</p> : null}
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
