import Link from "next/link";

import { Section } from "@/components/shared/section";
import { SiteContainer } from "@/components/shared/site-container";
import { PillButton } from "@/components/shared/pill-button";
import { Image } from "@/components/ui/Image";
import type { BoundImageMedia } from "@/components/ui/Image";
import CategoryBar from "./category-bar";

export type CatalogItem = {
  slug: string;
  name: string;
  description: string;
  price: string;
  href: string;
};

export type CatalogCategory = {
  slug: string;
  title: string;
  note?: string;
  items: CatalogItem[];
};

export type MenuCatalogProps = {
  id: string;
  title: string;
  intro?: string;
  action: { label: string; href: string };
  heroImage: BoundImageMedia;
  categories: CatalogCategory[];
};

export default function MenuCatalogView({
  id,
  title,
  intro,
  action,
  heroImage,
  categories,
}: MenuCatalogProps) {
  const headingId = `${id}-heading`;

  return (
    <Section
      id={id}
      aria-labelledby={headingId}
      spacing="none"
      container="none"
      className="bg-background text-foreground"
    >
      <SiteContainer className="pb-[32px] pt-[96px] desktop:pb-[48px] desktop:pt-[120px]">
        <div className="grid-site items-end gap-y-[24px]">
          <div className="col-span-4 tablet:col-span-8 desktop:col-span-8">
            <h1 id={headingId} className="type-h1 text-primary">
              {title}
            </h1>
            {intro ? (
              <p className="type-lead mt-[16px] max-w-[62ch] text-muted-foreground">
                {intro}
              </p>
            ) : null}
          </div>
          <div className="col-span-4 flex tablet:col-span-8 desktop:col-span-4 desktop:justify-end">
            <PillButton href={action.href} variant="primary">
              {action.label}
            </PillButton>
          </div>
        </div>
      </SiteContainer>

      <CategoryBar
        categories={categories.map((category) => ({
          slug: category.slug,
          title: category.title,
        }))}
      />

      {/* Split stage: the photograph keeps the left half of the viewport while
          the menu list scrolls in the right half, then releases at the end.
          58px is the height of the sticky category bar above it. */}
      <div
        className="bg-primary text-primary-foreground desktop:grid desktop:grid-cols-2 desktop:items-stretch"
        data-header-tone="dark"
      >
        <div className="relative">
          <Image
            media={heroImage}
            className="h-[240px] w-full object-cover tablet:h-[360px] desktop:sticky desktop:top-[58px] desktop:h-[calc(100dvh_-_58px)]"
          />
        </div>

        <div className="flex flex-col px-[length:var(--site-gutter-x)] py-[64px] desktop:py-[96px] desktop:pl-[48px] desktop:pr-[64px]">
          <div className="prose-measure flex flex-col gap-[48px] desktop:gap-[64px]">
            {categories.map((category) => (
              <div
                key={category.slug}
                id={category.slug}
                className="scroll-mt-[64px] desktop:scroll-mt-[80px]"
              >
                <h2 className="type-h2 text-primary-foreground">{category.title}</h2>
                {category.note ? (
                  <p className="type-small mt-[8px] max-w-[60ch] text-primary-foreground/75">
                    {category.note}
                  </p>
                ) : null}

                <ul className="mt-[24px] border-t border-primary-foreground/20">
                  {category.items.map((item) => (
                    <li
                      key={item.slug}
                      className="border-b border-primary-foreground/20"
                    >
                      <Link
                        href={item.href}
                        className="group flex flex-col gap-[4px] py-[16px] transition-colors duration-200 hover:text-secondary"
                      >
                        <span className="flex flex-wrap items-baseline justify-between gap-x-[16px] gap-y-[4px]">
                          <span className="type-h5 font-heading text-primary-foreground group-hover:text-secondary">
                            {item.name}
                          </span>
                          <span className="type-body shrink-0 font-medium text-primary-foreground group-hover:text-secondary">
                            {item.price}
                          </span>
                        </span>
                        <span className="type-small max-w-[58ch] text-primary-foreground/75">
                          {item.description}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
