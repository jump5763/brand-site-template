import type { BoundImageMedia } from "@/components/ui/Image";
import { PageHero } from "@/components/shared/page-hero";
import { Section } from "@/components/shared/section";

export type StoryHeroProps = {
  id: string;
  titleLines: string[];
  intro: string;
  media: BoundImageMedia;
};

export default function StoryHeroView({
  id,
  titleLines,
  intro,
  media,
}: StoryHeroProps) {
  return (
    <Section id={id} container="none" className="bg-background">
      <PageHero
        title={titleLines.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
        description={intro}
        media={media}
        mediaSide="start"
      />
    </Section>
  );
}
