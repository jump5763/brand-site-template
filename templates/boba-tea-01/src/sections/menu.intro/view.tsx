import type { BoundImageMedia } from "@/components/ui/Image";
import { CapsuleLink } from "@/components/shared/capsule-link";
import { PageHero } from "@/components/shared/page-hero";
import { Section } from "@/components/shared/section";

export type MenuIntroProps = {
  id: string;
  title: string;
  description: string;
  media: BoundImageMedia;
  action: { label: string; href: string };
};

export default function MenuIntroView({
  id,
  title,
  description,
  media,
  action,
}: MenuIntroProps) {
  return (
    <Section id={id} container="none" className="bg-background">
      <PageHero
        title={title}
        description={description}
        action={
          <CapsuleLink href={action.href} showArrow>
            {action.label}
          </CapsuleLink>
        }
        media={media}
      />
    </Section>
  );
}
