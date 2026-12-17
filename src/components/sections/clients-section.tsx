import { ClientMarquee } from "@/components/features/client-marquee";
import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/primitives/section";
import { Badge } from "@/components/ui/badge";
import type { ClientItem, Link, SectionCopy } from "@/lib/schema";

import { SectionHeader } from "./section-header";
import type { SectionBaseProps } from "./types";

type ClientsSectionProps = SectionBaseProps & {
  copy: SectionCopy;
  clients: ClientItem[];
  sampleLabel: string;
  viewAll?: Link;
};

export function ClientsSection({
  id,
  tone = "default",
  copy,
  clients,
  sampleLabel,
  viewAll,
}: ClientsSectionProps) {
  if (clients.length === 0) return null;
  return (
    <Section aria-labelledby={id} tone={tone}>
      <SectionHeader id={id} copy={copy} viewAll={viewAll} />
      <ClientMarquee clients={clients} sampleLabel={sampleLabel} />
    </Section>
  );
}

export function ClientWallSection({
  id,
  tone = "default",
  title,
  subtitle,
  clients,
  sampleLabel,
}: SectionBaseProps & {
  title: string;
  subtitle: string;
  clients: ClientItem[];
  sampleLabel: string;
}) {
  if (clients.length === 0) return null;
  return (
    <Section aria-labelledby={id} tone={tone}>
      <SectionHeader id={id} copy={{ title, subtitle }} />
      <ul className="grid border-t border-border sm:grid-cols-2 lg:grid-cols-3">
        {clients.map((client, i) => (
          <li key={client.name} className="border-b border-border sm:odd:border-r lg:border-r lg:[&:nth-child(3n)]:border-r-0">
            <Reveal delay={(i % 3) * 0.1} className="flex h-full flex-col justify-between gap-8 p-8 md:p-10">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-3xl">{client.name}</h3>
                {client.sample ? (
                  <Badge variant="outline" className="shrink-0 text-[10px] uppercase">
                    {sampleLabel}
                  </Badge>
                ) : null}
              </div>
              <p className="flex justify-between gap-4 text-xs tracking-[0.22em] text-muted-foreground uppercase">
                <span>{client.sector}</span>
                <span>{client.city}</span>
              </p>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
