import { Check } from "lucide-react";

import { ProjectBriefForm } from "@/components/features/project-brief-form";
import { Section } from "@/components/primitives/section";
import type { SectionCopy, Service, UiStrings } from "@/lib/schema";

import { SectionHeader } from "./section-header";
import type { SectionBaseProps } from "./types";

type BriefSectionProps = SectionBaseProps & {
  copy: SectionCopy;
  briefCopy: UiStrings["brief"];
  formCopy: UiStrings["form"];
  services: Service[];
  privacy: { label: string; href: string | null };
  endpoint: string;
};

export function BriefSection({
  id,
  tone = "default",
  copy,
  briefCopy,
  formCopy,
  services,
  privacy,
  endpoint,
}: BriefSectionProps) {
  return (
    <Section aria-labelledby={id} tone={tone}>
      <SectionHeader id={id} copy={copy} />
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <ProjectBriefForm
            briefCopy={briefCopy}
            formCopy={formCopy}
            services={services.map((s) => ({ value: s.slug, label: s.title }))}
            privacy={privacy}
            endpoint={endpoint}
          />
        </div>
        <aside className="lg:col-span-4">
          <div className="bg-surface p-8 md:p-10">
            <h3 className="text-3xl">{briefCopy.asideTitle}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {briefCopy.asideSubtitle}
            </p>
            <ul className="mt-8 border-t border-border">
              {briefCopy.asidePoints.map((point) => (
                <li key={point} className="flex items-start gap-3 border-b border-border py-4 text-sm leading-relaxed">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </Section>
  );
}
