import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";
import type { Link as LinkType, SectionCopy } from "@/lib/schema";

type SectionHeaderProps = {
  id: string;
  copy: SectionCopy;
  viewAll?: LinkType;
};

/** Shared section heading: small-caps eyebrow, large light serif title, quiet "view all" link. */
export function SectionHeader({ id, copy, viewAll }: SectionHeaderProps) {
  return (
    <Reveal className="mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
      <div className="max-w-3xl">
        {copy.eyebrow ? (
          <p className="text-xs tracking-[0.28em] text-primary uppercase">{copy.eyebrow}</p>
        ) : null}
        <h2 id={id} className="mt-4 text-4xl leading-[1.08] sm:text-5xl md:text-6xl">
          {copy.title}
        </h2>
        {copy.subtitle ? (
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            {copy.subtitle}
          </p>
        ) : null}
      </div>
      {viewAll ? (
        <Link
          href={viewAll.href}
          className="wt-underline inline-flex min-h-10 shrink-0 items-center self-start text-xs tracking-[0.22em] uppercase md:self-end"
        >
          {viewAll.label}
        </Link>
      ) : null}
    </Reveal>
  );
}
