import type { BoundImageMedia } from "@/components/ui/Image";
import { PageHero } from "@/components/shared/page-hero";
import { Section } from "@/components/shared/section";

export type FaqIntroProps = {
  id: string;
  title: string;
  intro: string;
  media: BoundImageMedia;
};

export default function FaqIntroView({ id, title, intro, media }: FaqIntroProps) {
  return (
    <Section id={id} container="none" className="bg-background">
      <PageHero
        title={title}
        description={intro}
        media={media}
        mediaSide="start"
      />
    </Section>
  );
}
