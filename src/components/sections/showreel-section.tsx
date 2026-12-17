import { VideoLightbox } from "@/components/features/video-lightbox";
import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/primitives/container";
import type { Site, UiStrings } from "@/lib/schema";
import { cn } from "@/lib/utils";

import type { SectionBaseProps } from "./types";

type ShowreelSectionProps = SectionBaseProps & {
  showreel: Site["pages"]["home"]["hero"]["showreel"];
  videoId?: string;
  ui: UiStrings;
};

/** Home showreel: a wide, calm poster that opens the studio film in the VideoLightbox. */
export function ShowreelSection({ id, tone = "default", showreel, videoId, ui }: ShowreelSectionProps) {
  return (
    <section aria-labelledby={id} className={cn("py-section", tone === "surface" && "bg-surface")}>
      <Container>
        <Reveal className="mb-10 flex flex-col gap-3 md:mb-14 md:flex-row md:items-end md:justify-between">
          <div>
            {showreel.eyebrow ? (
              <p className="text-xs tracking-[0.28em] text-primary uppercase">{showreel.eyebrow}</p>
            ) : null}
            <h2 id={id} className="mt-4 text-4xl leading-tight md:text-6xl">
              {showreel.title}
            </h2>
          </div>
        </Reveal>
        <Reveal>
          <VideoLightbox
            title={showreel.title}
            duration={showreel.duration}
            caption={showreel.caption}
            poster={showreel.poster}
            videoId={videoId}
            playLabel={ui.video.play}
            closeLabel={ui.video.close}
            durationLabel={ui.video.durationLabel}
            cursorLabel={ui.cursorLabels.play}
          />
        </Reveal>
      </Container>
    </section>
  );
}
