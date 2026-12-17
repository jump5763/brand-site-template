import type { BoundImageMedia } from "@/components/ui/Image";
import { PageHero } from "@/components/shared/page-hero";
import { Section } from "@/components/shared/section";

export type LocationsIntroProps = {
  id: string;
  title: string;
  intro: string;
  media: BoundImageMedia;
};

export default function LocationsIntroView({
  id,
  title,
  intro,
  media,
}: LocationsIntroProps) {
  return (
    <Section id={id} container="none" className="bg-background">
      <PageHero title={title} description={intro} media={media} />
    </Section>
  );
}
