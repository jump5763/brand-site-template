import type { BoundImageMedia } from "@/components/ui/Image";
import { MediaFrame } from "@/components/shared/media-frame";
import { ScallopedPanel } from "@/components/shared/scalloped-panel";
import { Section } from "@/components/shared/section";

export type StoryPanelProps = {
  id: string;
  title: string;
  paragraphs: string[];
  media: BoundImageMedia;
};

export default function StoryPanelView({
  id,
  title,
  paragraphs,
  media,
}: StoryPanelProps) {
  /* The wine surface and its scalloped edges run to both viewport edges, so the
     panel cannot sit inside the site container. Only the copy and photograph
     inside it keep the grid alignment. The section itself adds no vertical gap,
     which lets the lobes meet the neighbouring bands directly; it is also raised
     above them so the bottom lobes paint over the next band instead of being
     covered by it. */
  return (
    <Section
      id={id}
      container="none"
      className="section-band-flush relative z-10 bg-background"
    >
      <ScallopedPanel
        tone="wine"
        edges="both"
        innerClassName="px-0 py-12 tablet:px-0 tablet:py-16 desktop:px-0 desktop:py-20"
      >
        <div className="container-site">
          <div className="grid gap-10 desktop:grid-cols-12 desktop:items-center desktop:gap-12">
            <div className="desktop:col-span-6">
              <h2 className="t-h2 text-background">{title}</h2>
              <div className="mt-6 flex flex-col gap-4">
                {paragraphs.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 24)}
                    className="reading-measure t-body text-background/80"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
            <div className="desktop:col-span-6">
              <MediaFrame
                media={media}
                imageClassName="aspect-[4/3]"
                sizes="(min-width: 1280px) 40vw, 90vw"
              />
            </div>
          </div>
        </div>
      </ScallopedPanel>
    </Section>
  );
}
