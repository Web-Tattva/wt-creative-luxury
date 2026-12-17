import { Star } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/primitives/section";
import { SmartLink } from "@/components/primitives/smart-link";
import { Badge } from "@/components/ui/badge";
import type { Link, SectionCopy, Testimonial, UiStrings } from "@/lib/schema";

import { SectionHeader } from "./section-header";
import type { SectionBaseProps } from "./types";

type TestimonialsSectionProps = SectionBaseProps & {
  copy?: SectionCopy;
  reviews: Testimonial[];
  sampleLabel: string;
  limit?: number;
  viewAll?: Link;
  serviceNames?: Record<string, string>;
};

export function TestimonialsSection({
  id,
  tone = "default",
  copy,
  reviews,
  sampleLabel,
  limit,
  viewAll,
  serviceNames,
}: TestimonialsSectionProps) {
  const shown = limit ? reviews.slice(0, limit) : reviews;
  if (shown.length === 0) return null;

  return (
    <Section aria-labelledby={copy ? id : undefined} tone={tone}>
      {copy ? <SectionHeader id={id} copy={copy} viewAll={viewAll} /> : null}
      <div className="grid gap-x-12 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((item, i) => (
          <Reveal key={`${item.name}-${item.company}`} delay={(i % 3) * 0.12}>
            <figure className="flex h-full flex-col border-t border-border pt-8">
              <div className="flex items-center justify-between gap-2">
                <span className="font-heading text-6xl leading-none text-primary/70" aria-hidden="true">
                  “
                </span>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-0.5 text-primary" role="img" aria-label={`${item.rating}/5`}>
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star key={idx} className="size-3 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  {item.sample ? (
                    <Badge variant="outline" className="text-[10px] uppercase">
                      {sampleLabel}
                    </Badge>
                  ) : null}
                </div>
              </div>
              <blockquote className="mt-2 flex-1 font-heading text-2xl leading-snug">{item.quote}</blockquote>
              <figcaption className="mt-8">
                <p className="text-xs tracking-[0.22em] uppercase">{item.name}</p>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  {item.role}, {item.company}
                </p>
                {item.service && serviceNames?.[item.service] ? (
                  <p className="mt-1 text-sm text-primary italic">{serviceNames[item.service]}</p>
                ) : null}
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function ReviewSummarySection({
  id,
  tone = "default",
  reviews,
  labels,
  writeReview,
  externalLabel,
}: SectionBaseProps & {
  reviews: Testimonial[];
  labels: UiStrings["reviews"];
  writeReview?: Link;
  externalLabel: string;
}) {
  if (reviews.length === 0) return null;
  const avg = (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1);

  return (
    <Section aria-labelledby={id} tone={tone} size="sm">
      <div className="flex flex-wrap items-end justify-between gap-6 border-y border-border py-10">
        <div className="flex items-baseline gap-5">
          <span className="font-heading text-7xl leading-none font-light">{avg}</span>
          <div>
            <p className="text-xs tracking-[0.22em] uppercase">{labels.average}</p>
            <p className="text-sm text-muted-foreground">
              {labels.basedOn.replace("{count}", String(reviews.length))}
            </p>
          </div>
        </div>
        {writeReview ? (
          <SmartLink
            href={writeReview.href}
            externalLabel={externalLabel}
            className="wt-underline inline-flex min-h-10 items-center text-xs tracking-[0.22em] uppercase"
          >
            {writeReview.label}
          </SmartLink>
        ) : null}
      </div>
    </Section>
  );
}
