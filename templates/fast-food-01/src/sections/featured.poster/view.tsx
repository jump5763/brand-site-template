import { Section } from "@/components/shared/section";
import { PillButton } from "@/components/shared/pill-button";
import FeaturedDeck, { type FeaturedItem } from "./deck";

export type FeaturedPosterProps = {
  id: string;
  title: string;
  intro: string;
  action: { label: string; href: string };
  items: FeaturedItem[];
};

export default function FeaturedPosterView({
  id,
  title,
  intro,
  action,
  items,
}: FeaturedPosterProps) {
  const headingId = `${id}-heading`;

  return (
    <Section
      id={id}
      aria-labelledby={headingId}
      spacing="none"
      className="bg-background py-[96px] desktop:py-[120px]"
    >
      <div className="mx-auto max-w-[720px] text-center">
        <h2 id={headingId} className="type-h2 text-primary">
          {title}
        </h2>
        <p className="type-lead mt-[16px] text-muted-foreground">{intro}</p>
      </div>

      <div className="mt-[48px] desktop:mt-[64px]">
        <FeaturedDeck items={items} />
      </div>

      <div className="mt-[48px] flex justify-center desktop:mt-[64px]">
        <PillButton href={action.href} variant="primary">
          {action.label}
        </PillButton>
      </div>
    </Section>
  );
}
