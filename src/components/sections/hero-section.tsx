import Link from "next/link";

import { HeavyEffect } from "@/components/motion/heavy-effect";
import { Container } from "@/components/primitives/container";
import { Image } from "@/components/primitives/image";
import type { Site, UiStrings } from "@/lib/schema";

type HeroSectionProps = {
  id: string;
  hero: Site["pages"]["home"]["hero"];
  ui: UiStrings;
};

/**
 * Minimal Luxury hero: a full-bleed image (first slide, the LCP element, preloaded and
 * never replaced) with a quiet serif headline. Once idle, <HeavyEffect> layers the slow
 * crossfade slideshow over it; lite / reduced-motion visitors keep the static first image.
 */
export function HeroSection({ id, hero, ui }: HeroSectionProps) {
  const [first] = hero.slides;
  return (
    <section aria-labelledby={id} className="relative">
      <div className="relative h-[min(82svh,52rem)] min-h-[32rem] w-full overflow-hidden bg-muted">
        {first ? (
          <Image
            image={first}
            preload
            fetchPriority="high"
            sizes="100vw"
            noPlaceholder
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : null}
        {hero.slides.length > 1 ? (
          <HeavyEffect
            className="absolute inset-0"
            effect="heroSlideshow"
            props={{ slides: hero.slides, seconds: hero.slideSeconds, labels: ui.slideshow }}
            poster={null}
          />
        ) : null}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/10"
          aria-hidden="true"
        />
        <Container className="pointer-events-none relative flex h-full flex-col justify-end pb-20 text-white md:pb-24">
          <div className="max-w-3xl">
            <p className="text-xs tracking-[0.28em] uppercase text-white/85">{hero.eyebrow}</p>
            <h1
              id={id}
              className="mt-5 font-heading text-[2.6rem] leading-[1.02] font-light sm:text-6xl lg:text-7xl xl:text-[5.25rem]"
            >
              {hero.title}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/85 md:text-lg">
              {hero.subtitle}
            </p>
            <div className="pointer-events-auto mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link
                href={hero.primaryCta.href}
                prefetch={false}
                className="inline-flex min-h-12 items-center border border-white/80 bg-white px-7 text-xs tracking-[0.22em] text-neutral-900 uppercase transition-colors duration-700 hover:bg-transparent hover:text-white"
              >
                {hero.primaryCta.label}
              </Link>
              {hero.secondaryCta ? (
                <Link
                  href={hero.secondaryCta.href}
                  prefetch={false}
                  className="wt-underline inline-flex min-h-10 items-center text-xs tracking-[0.22em] uppercase"
                >
                  {hero.secondaryCta.label}
                </Link>
              ) : null}
            </div>
          </div>
        </Container>
      </div>
      {hero.highlights.length > 0 ? (
        <Container>
          <ul className="grid gap-y-3 border-b border-border py-6 text-xs tracking-[0.2em] text-muted-foreground uppercase sm:grid-cols-3 sm:divide-x sm:divide-border">
            {hero.highlights.map((item) => (
              <li key={item} className="sm:px-6 sm:first:pl-0 sm:text-center sm:first:text-left sm:last:text-right">
                {item}
              </li>
            ))}
          </ul>
        </Container>
      ) : null}
    </section>
  );
}
