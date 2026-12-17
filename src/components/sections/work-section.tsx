import { WorkFilterGrid } from "@/components/features/work-filter-grid";
import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/primitives/section";
import type { Link, SectionCopy, UiStrings, WorkItem } from "@/lib/schema";

import { SectionHeader } from "./section-header";
import type { SectionBaseProps } from "./types";

type WorkSectionProps = SectionBaseProps & {
  copy?: SectionCopy;
  items: WorkItem[];
  ui: UiStrings;
  viewAll?: Link;
  showFilters?: boolean;
};

export function WorkSection({
  id,
  tone = "default",
  copy,
  items,
  ui,
  viewAll,
  showFilters = false,
}: WorkSectionProps) {
  if (items.length === 0) return null;
  return (
    <Section aria-labelledby={copy ? id : undefined} tone={tone}>
      {copy ? <SectionHeader id={id} copy={copy} viewAll={viewAll} /> : null}
      <Reveal>
        <WorkFilterGrid
          items={items}
          allLabel={ui.work.allCategories}
          viewLabel={ui.work.viewCaseStudy}
          emptyState={ui.work.emptyState}
          sampleLabel={ui.sampleBadge}
          cursorLabel={ui.cursorLabels.view}
          showFilters={showFilters}
        />
      </Reveal>
    </Section>
  );
}
