import { Reveal } from "@/components/motion/reveal";
import { Icon } from "@/components/primitives/icon";
import { Image } from "@/components/primitives/image";
import { Section } from "@/components/primitives/section";
import type { Site } from "@/lib/schema";

import { SectionHeader } from "./section-header";
import type { SectionBaseProps } from "./types";

/** Studio story: a tall image beside unhurried paragraphs. */
export function StorySection({
  id,
  tone = "default",
  story,
}: SectionBaseProps & { story: Site["pages"]["about"]["story"] }) {
  return (
    <Section aria-labelledby={id} tone={tone}>
      <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-20">
        {story.image ? (
          <Reveal className="overflow-hidden bg-muted lg:col-span-5">
            <Image
              image={story.image}
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="aspect-[4/5] w-full object-cover"
            />
          </Reveal>
        ) : null}
        <Reveal delay={0.15} className={story.image ? "lg:col-span-6 lg:col-start-7" : "lg:col-span-9"}>
          {story.eyebrow ? (
            <p className="text-xs tracking-[0.28em] text-primary uppercase">{story.eyebrow}</p>
          ) : null}
          <h2 id={id} className="mt-5 text-4xl leading-[1.1] md:text-5xl">
            {story.title}
          </h2>
          <div className="mt-8 space-y-6 text-base leading-relaxed text-muted-foreground md:text-lg">
            {story.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

export function ValuesSection({
  id,
  tone = "surface",
  values,
}: SectionBaseProps & { values: Site["pages"]["about"]["values"] }) {
  if (values.items.length === 0) return null;
  return (
    <Section aria-labelledby={id} tone={tone}>
      <SectionHeader id={id} copy={values} />
      <div className="grid gap-x-10 gap-y-14 md:grid-cols-2 lg:grid-cols-4">
        {values.items.map((item, i) => (
          <Reveal key={item.title} delay={i * 0.12} className="border-t border-border pt-8">
            <Icon name={item.icon} className="size-5 text-primary" />
            <h3 className="mt-6 text-3xl">{item.title}</h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">{item.description}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
