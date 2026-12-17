import type { BoundImageMedia } from "@/components/ui/Image";
import { ItemCard } from "@/components/shared/item-card";
import { Section } from "@/components/shared/section";

export type MenuCatalogProps = {
  id: string;
  category: {
    name: string;
    description?: string;
    items: {
      name: string;
      description: string;
      price: string;
      badge?: string;
      image: BoundImageMedia;
      href: string;
    }[];
  };
  labels: { itemActionLabel: string };
};

export default function MenuCatalogView({ id, category, labels }: MenuCatalogProps) {
  const headingId = `${id}-heading`;

  /* Anchor jumps land on the category heading instead of the section box, so
     the heading settles just below the floating header. */
  return (
    <Section
      id={id}
      container="none"
      aria-labelledby={headingId}
      className="section-band-tight scroll-mt-[var(--anchor-offset-heading)] bg-primary text-primary-foreground"
    >
      <div className="container-site">
        <div className="flex flex-col gap-3 tablet:flex-row tablet:items-baseline tablet:justify-between tablet:gap-10">
          <h2 id={headingId} className="t-h2 text-background">
            {category.name}
          </h2>
          {category.description ? (
            <p className="t-body text-background/70 tablet:max-w-[44ch] tablet:text-right">
              {category.description}
            </p>
          ) : null}
        </div>

        <ul className="mt-10 grid gap-6 tablet:grid-cols-2 tablet:gap-4 desktop:grid-cols-4 desktop:gap-6">
          {category.items.map((item) => (
            <li key={item.name} className="h-full">
              <ItemCard
                name={item.name}
                description={item.description}
                price={item.price}
                image={item.image}
                href={item.href}
                actionLabel={labels.itemActionLabel}
                sizes="(min-width: 1280px) 23vw, (min-width: 768px) 46vw, 92vw"
              />
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
