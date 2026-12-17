import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Section } from "@/components/shared/section";
import { SiteContainer } from "@/components/shared/site-container";
import { PillButton } from "@/components/shared/pill-button";
import { Image } from "@/components/ui/Image";
import type { BoundImageMedia } from "@/components/ui/Image";
import ItemImageZoom from "./item-image-zoom";

export type MenuItemDetail = {
  slug: string;
  name: string;
  description: string;
  price: string;
  image: BoundImageMedia;
  categoryTitle: string;
  backHref: string;
  story?: string;
};

export type MenuItemProps = {
  id: string;
  menuPath: string;
  orderAction: { label: string; href: string };
  item: MenuItemDetail | null;
};

export default function MenuItemView({
  id,
  menuPath,
  orderAction,
  item,
}: MenuItemProps) {
  const headingId = `${id}-heading`;

  if (!item) {
    return (
      <Section
        id={id}
        aria-labelledby={headingId}
        spacing="none"
        className="bg-background text-foreground pb-[64px] pt-[96px] desktop:pb-[96px] desktop:pt-[120px]"
      >
        <div className="max-w-[62ch] rounded-[16px] border border-border bg-card p-[24px] desktop:p-[32px]">
          <h1 id={headingId} className="type-h2 text-primary">
            This item is no longer on the menu
          </h1>
          <p className="type-body mt-[16px] text-muted-foreground">
            The dish you followed is not part of the current menu. Everything we serve
            today is listed on the menu page.
          </p>
          <div className="mt-[24px]">
            <PillButton href={menuPath} variant="primary">
              Back to the menu
            </PillButton>
          </div>
        </div>
      </Section>
    );
  }

  return (
    <Section
      id={id}
      aria-labelledby={headingId}
      spacing="none"
      container="none"
      className="bg-background text-foreground"
    >
      <SiteContainer className="pb-[48px] pt-[88px] desktop:pb-[48px] desktop:pt-[120px]">
        <div className="grid-site items-start gap-y-[24px] desktop:gap-y-0">
          <div className="col-span-4 tablet:col-span-8 desktop:col-span-6">
            <div className="relative desktop:sticky desktop:top-[112px]">
              <div className="relative overflow-hidden rounded-[16px] border border-border bg-card">
                <Image
                  media={item.image}
                  className="aspect-[4/3] w-full object-cover tablet:aspect-[16/9] desktop:aspect-auto desktop:h-[calc(100dvh_-_168px)] desktop:max-h-[560px]"
                />
                <ItemImageZoom
                  media={item.image}
                  itemName={item.name}
                  className="absolute right-[16px] top-[16px]"
                />
              </div>
            </div>
          </div>

          <div className="col-span-4 tablet:col-span-8 desktop:col-span-6 desktop:col-start-7">
            <div className="flex flex-col desktop:h-[calc(100dvh_-_168px)] desktop:max-h-[560px]">
              <div className="desktop:min-h-0 desktop:flex-1 desktop:overflow-y-auto desktop:overscroll-contain desktop:pr-[8px]">
                <Link
                  href={item.backHref}
                  className="inline-flex min-h-[44px] items-center gap-[8px] type-small font-medium text-muted-foreground underline decoration-1 underline-offset-[6px] transition-colors duration-200 hover:text-primary"
                >
                  <ArrowLeft className="size-[16px]" aria-hidden="true" />
                  Back to {item.categoryTitle}
                </Link>

                <h1 id={headingId} className="type-h3 mt-[8px] text-primary">
                  {item.name}
                </h1>
                <p className="type-h5 mt-[12px] font-medium text-primary">{item.price}</p>
                <p className="type-lead mt-[16px] max-w-[44ch] text-muted-foreground">
                  {item.description}
                </p>

                {item.story ? (
                  <div className="mt-[24px] border-t border-border pt-[24px]">
                    <h2 className="type-h6 text-primary">Dish story</h2>
                    <p className="type-body mt-[8px] max-w-[44ch] text-muted-foreground">
                      {item.story}
                    </p>
                  </div>
                ) : null}
              </div>

              <div className="mt-[24px] desktop:mt-[16px] desktop:border-t desktop:border-border desktop:pt-[16px]">
                <PillButton
                  href={orderAction.href}
                  variant="primary"
                  className="w-full tablet:w-auto desktop:w-full"
                >
                  {orderAction.label}
                </PillButton>
              </div>
            </div>
          </div>
        </div>
      </SiteContainer>
    </Section>
  );
}
