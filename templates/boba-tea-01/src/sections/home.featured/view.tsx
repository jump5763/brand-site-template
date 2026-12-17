import type { BoundImageMedia } from "@/components/ui/Image";
import { CapsuleLink } from "@/components/shared/capsule-link";
import { ItemCard } from "@/components/shared/item-card";
import { Section } from "@/components/shared/section";
import { SiteContainer } from "@/components/shared/site-container";

export type HomeFeaturedProps = {
  id: string;
  title: string;
  description: string;
  itemActionLabel: string;
  action: { label: string; href: string };
  items: {
    name: string;
    description: string;
    price: string;
    badge?: string;
    image: BoundImageMedia;
    href: string;
  }[];
};

export default function HomeFeaturedView({
  id,
  title,
  description,
  itemActionLabel,
  action,
  items,
}: HomeFeaturedProps) {
  return (
    <Section id={id} container="none" className="bg-primary text-primary-foreground">
      <SiteContainer>
        <div className="flex flex-col gap-6 tablet:flex-row tablet:items-end tablet:justify-between tablet:gap-12">
          <div>
            <h2 className="t-h2 max-w-[18ch] text-background">{title}</h2>
            <p className="reading-measure t-lead mt-5 text-background/75">
              {description}
            </p>
          </div>
          <CapsuleLink href={action.href} showArrow className="focus-visible:outline-background">
            {action.label}
          </CapsuleLink>
        </div>

        <ul className="mt-12 grid gap-6 tablet:grid-cols-2 tablet:gap-4 desktop:mt-16 desktop:grid-cols-4 desktop:gap-6">
          {items.map((item) => (
            <li key={item.name} className="h-full">
              <ItemCard
                name={item.name}
                description={item.description}
                price={item.price}
                image={item.image}
                href={item.href}
                actionLabel={itemActionLabel}
                sizes="(min-width: 1280px) 23vw, (min-width: 768px) 46vw, 92vw"
              />
            </li>
          ))}
        </ul>
      </SiteContainer>
    </Section>
  );
}
