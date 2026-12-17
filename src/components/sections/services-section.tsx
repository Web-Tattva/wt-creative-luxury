import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/primitives/container";
import { Icon } from "@/components/primitives/icon";
import { Section } from "@/components/primitives/section";
import { Button } from "@/components/ui/button";
import { servicePath } from "@/lib/routes";
import type { Link as LinkType, SectionCopy, Service, Site, UiStrings } from "@/lib/schema";

import { SectionHeader } from "./section-header";
import type { SectionBaseProps } from "./types";

type ServicesSectionProps = SectionBaseProps & {
  copy: SectionCopy;
  services: Service[];
  learnMoreLabel: string;
  viewAll?: LinkType;
};

export function ServicesSection({
  id,
  tone = "default",
  copy,
  services,
  learnMoreLabel,
  viewAll,
}: ServicesSectionProps) {
  if (services.length === 0) return null;

  return (
    <Section aria-labelledby={id} tone={tone}>
      <SectionHeader id={id} copy={copy} viewAll={viewAll} />
      <ul className="border-t border-border">
        {services.map((service, idx) => (
          <li key={service.slug} className="border-b border-border">
            <Reveal delay={Math.min(idx, 3) * 0.08}>
              <Link
                href={servicePath(service.slug)}
                aria-label={`${learnMoreLabel}: ${service.title}`}
                className="group grid gap-4 py-9 md:grid-cols-12 md:items-baseline md:gap-8 md:py-12"
              >
                <span className="font-heading text-lg text-primary italic md:col-span-1">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="text-3xl leading-tight transition-transform duration-1000 ease-brand group-hover:translate-x-2 md:col-span-5 md:text-4xl">
                  {service.title}
                </h3>
                <p className="leading-relaxed text-muted-foreground md:col-span-4">{service.summary}</p>
                <span className="flex items-center justify-between gap-4 md:col-span-2 md:flex-col md:items-end">
                  {service.price ? (
                    <span className="text-sm text-foreground md:text-right">{service.price}</span>
                  ) : null}
                  <span className="inline-flex items-center gap-2 text-xs tracking-[0.22em] text-muted-foreground uppercase transition-colors duration-700 group-hover:text-foreground">
                    {learnMoreLabel}
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </span>
                </span>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function ServiceDetailSection({
  id,
  service,
  detailCopy,
  ui,
}: {
  id: string;
  service: Service;
  detailCopy: Site["pages"]["services"]["detail"];
  ui: UiStrings;
}) {
  return (
    <section aria-labelledby={id} className="pt-8 pb-section md:pt-12">
      <Container>
        <Link
          href="/services"
          className="inline-flex min-h-10 items-center gap-2 text-xs tracking-[0.22em] uppercase text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" aria-hidden="true" />
          <span>{ui.backToServices}</span>
        </Link>

        <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-3 text-xs tracking-[0.22em] text-primary uppercase">
              <Icon name={service.icon} className="size-4" />
              {service.price ? <span>{service.price}</span> : null}
            </div>
            <h1
              id={id}
              className="mt-5 text-5xl leading-[1.05] sm:text-6xl"
            >
              {service.title}
            </h1>
            <p className="mt-6 text-xl leading-relaxed text-muted-foreground">
              {service.summary}
            </p>
            <div className="mt-8 space-y-5 text-base leading-relaxed md:text-lg">
              {service.description.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="bg-surface p-8 md:p-10">
              <h2 className="text-xs tracking-[0.22em] text-primary uppercase">
                {detailCopy.featuresTitle}
              </h2>
              <ul className="mt-6 border-t border-border">
                {service.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 border-b border-border py-4">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              {service.price ? (
                <div className="mt-8">
                  <span className="text-xs tracking-[0.22em] uppercase text-muted-foreground">
                    {detailCopy.priceTitle}
                  </span>
                  <p className="mt-2 font-heading text-4xl">{service.price}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{detailCopy.priceNote}</p>
                </div>
              ) : null}
              <Button asChild size="lg" className="mt-8 min-h-12 w-full gap-2 text-xs tracking-[0.22em] uppercase">
                <Link href="/start-a-project">
                  <span>{detailCopy.ctaTitle}</span>
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </aside>
        </div>
      </Container>
    </section>
  );
}
