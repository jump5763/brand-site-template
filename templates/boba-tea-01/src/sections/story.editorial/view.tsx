import type { BoundImageMedia } from "@/components/ui/Image";
import { MediaFrame } from "@/components/shared/media-frame";
import { Section } from "@/components/shared/section";

export type StoryEditorialProps = {
  id: string;
  title: string;
  paragraphs: string[];
  caption: string;
  media: BoundImageMedia;
};

export default function StoryEditorialView({
  id,
  title,
  paragraphs,
  caption,
  media,
}: StoryEditorialProps) {
  return (
    <Section id={id} container="none" className="bg-background">
      <div className="container-site">
        <div className="grid gap-8 desktop:grid-cols-12 desktop:gap-12">
          <div className="desktop:col-span-5">
            <h2 className="t-h2 text-foreground">{title}</h2>
          </div>
          <div className="flex flex-col gap-6 desktop:col-span-6 desktop:col-start-7">
            {paragraphs.map((paragraph) => (
              <p
                key={paragraph.slice(0, 24)}
                className="reading-measure t-lead text-foreground/80"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <figure className="mt-12 tablet:mt-16">
          <MediaFrame
            media={media}
            imageClassName="aspect-[16/10] desktop:aspect-[21/9]"
            sizes="(min-width: 1280px) 88vw, 92vw"
          />
          <figcaption className="t-caption mt-4 text-muted-foreground">
            {caption}
          </figcaption>
        </figure>
      </div>
    </Section>
  );
}
