import { ArrowLeft } from "lucide-react";
import Link from "next/link";

import { ImageLightbox } from "@/components/features/image-lightbox";
import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/primitives/container";
import { Image } from "@/components/primitives/image";
import { Section } from "@/components/primitives/section";
import { Badge } from "@/components/ui/badge";
import { workPath } from "@/lib/routes";
import type { Site, UiStrings, WorkItem } from "@/lib/schema";

import type { SectionBaseProps } from "./types";

const label = "text-xs tracking-[0.22em] uppercase text-muted-foreground";

function Numeral({ n }: { n: string }) {
  return <p className="font-heading text-lg text-primary italic">{n}</p>;
}

/** Case study opening: quiet text column beside a tall cover image, then key figures. */
export function CaseHeroSection({ id, work, ui }: { id: string; work: WorkItem; ui: UiStrings }) {
  return (
    <section aria-labelledby={id} className="pt-8 pb-section-sm md:pt-12">
      <Container>
        <Link
          href="/work"
          className="inline-flex min-h-10 items-center gap-2 text-xs tracking-[0.22em] text-muted-foreground uppercase transition-colors duration-700 hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" aria-hidden="true" />
          <span>{ui.backToWork}</span>
        </Link>

        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs tracking-[0.22em] text-primary uppercase">{work.categoryLabel}</span>
              {work.sample ? (
                <Badge variant="outline" className="text-[10px] uppercase">
                  {ui.sampleBadge}
                </Badge>
              ) : null}
            </div>
            <h1 id={id} className="mt-5 text-[2.5rem] leading-[1.05] sm:text-6xl lg:text-7xl">
              {work.title}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">{work.summary}</p>
            <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-border pt-6">
              <div>
                <dt className={label}>{ui.work.clientLabel}</dt>
                <dd className="mt-2 font-heading text-xl">{work.client}</dd>
              </div>
              <div>
                <dt className={label}>{ui.work.yearLabel}</dt>
                <dd className="mt-2 font-heading text-xl">{work.year}</dd>
              </div>
            </dl>
          </div>
          <div className="overflow-hidden bg-muted lg:col-span-6">
            <Image
              image={work.cover}
              preload
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
        </div>

        <dl className="mt-section-sm grid gap-y-8 border-y border-border py-10 sm:grid-cols-3 sm:divide-x sm:divide-border">
          {work.metrics.map((m) => (
            <div key={m.label} className="sm:px-8 sm:first:pl-0">
              <dt className={label}>{m.label}</dt>
              <dd className="mt-3 font-heading text-4xl md:text-5xl">{m.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}

export function CaseBriefSection({
  id,
  tone = "default",
  work,
  copy,
}: SectionBaseProps & { work: WorkItem; copy: Site["pages"]["caseStudy"] }) {
  return (
    <Section aria-labelledby={id} tone={tone}>
      <div className="grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <Numeral n="I." />
          <h2 id={id} className="mt-3 text-4xl md:text-5xl">
            {copy.briefTitle}
          </h2>
        </Reveal>
        <div className="grid gap-12 md:grid-cols-2 lg:col-span-8">
          <Reveal>
            <h3 className={label}>{copy.challengeLabel}</h3>
            <p className="mt-4 text-lg leading-relaxed">{work.brief.challenge}</p>
          </Reveal>
          <Reveal delay={0.15}>
            <h3 className={label}>{copy.approachLabel}</h3>
            <p className="mt-4 text-lg leading-relaxed">{work.brief.approach}</p>
          </Reveal>
          <Reveal className="md:col-span-2">
            <h3 className={label}>{copy.deliverablesLabel}</h3>
            <ul className="mt-4 grid gap-x-10 border-t border-border sm:grid-cols-2">
              {work.brief.deliverables.map((d) => (
                <li key={d} className="border-b border-border py-4 font-heading text-xl">
                  {d}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

/** Process timeline for one project: phases on a hairline rail. */
export function CaseProcessSection({
  id,
  tone = "surface",
  work,
  title,
}: SectionBaseProps & { work: WorkItem; title: string }) {
  return (
    <Section aria-labelledby={id} tone={tone}>
      <Reveal>
        <Numeral n="II." />
        <h2 id={id} className="mt-3 text-4xl md:text-5xl">
          {title}
        </h2>
      </Reveal>
      <ol className="relative mt-14 grid gap-12 md:grid-cols-3 md:gap-10">
        <span className="absolute top-[0.4rem] right-0 left-0 hidden h-px bg-border md:block" aria-hidden="true" />
        {work.processSteps.map((step, i) => (
          <li key={step.phase} className="relative">
            <Reveal delay={i * 0.15}>
              <span className="relative block size-3 rounded-full border border-primary bg-background" aria-hidden="true" />
              <p className="mt-6 text-xs tracking-[0.22em] text-primary uppercase">{step.phase}</p>
              <h3 className="mt-3 text-2xl">{step.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{step.detail}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function CaseGallerySection({
  id,
  tone = "default",
  work,
  title,
  ui,
}: SectionBaseProps & { work: WorkItem; title: string; ui: UiStrings }) {
  return (
    <Section aria-labelledby={id} tone={tone}>
      <Reveal className="mb-12">
        <Numeral n="III." />
        <h2 id={id} className="mt-3 text-4xl md:text-5xl">
          {title}
        </h2>
      </Reveal>
      <ImageLightbox images={work.gallery} labels={ui.lightbox} cursorLabel={ui.cursorLabels.view} />
    </Section>
  );
}

export function CaseResultsSection({
  id,
  tone = "surface",
  work,
  title,
  nextWork,
  nextLabel,
}: SectionBaseProps & { work: WorkItem; title: string; nextWork?: WorkItem; nextLabel: string }) {
  return (
    <Section aria-labelledby={id} tone={tone}>
      <div className="grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <Numeral n="IV." />
          <h2 id={id} className="mt-3 text-4xl md:text-5xl">
            {title}
          </h2>
          <p className="mt-8 font-heading text-3xl leading-snug italic">{work.results.headline}</p>
          <p className="mt-5 leading-relaxed text-muted-foreground">{work.results.summary}</p>
        </Reveal>
        <Reveal className="lg:col-span-6 lg:col-start-7" delay={0.15}>
          <ul className="border-t border-border">
            {work.results.outcomes.map((outcome) => (
              <li key={outcome} className="border-b border-border py-5 text-lg leading-relaxed">
                {outcome}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
      {nextWork ? (
        <Reveal className="mt-section-sm">
          <Link
            href={workPath(nextWork.slug)}
            className="group grid items-center gap-6 border-t border-border pt-10 sm:grid-cols-[1fr_auto]"
          >
            <div>
              <span className={label}>{nextLabel}</span>
              <p className="mt-3 font-heading text-3xl md:text-5xl">
                <span className="wt-underline">{nextWork.title}</span>
              </p>
            </div>
            <div className="w-40 overflow-hidden bg-muted sm:w-48">
              <Image image={nextWork.cover} sizes="12rem" className="wt-zoom aspect-[4/5] w-full object-cover" />
            </div>
          </Link>
        </Reveal>
      ) : null}
    </Section>
  );
}
