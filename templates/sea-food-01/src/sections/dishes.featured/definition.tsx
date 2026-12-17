import type { DishesFeaturedSection, SiteDocument } from "@/site-schema/generated/types";
import { resolveAction } from "@/site-schema/runtime/resolve-link";
import { resolveMedia } from "@/site-schema/runtime/resolve-media";
import { findDishPagePath, findMenuEntry } from "@/site-schema/runtime/site-catalog";
import { formatMenuPrice } from "@/lib/menu-price";
import FeaturedView, { type FeaturedDish, type FeaturedProps } from "./view";

export const toProps = (section: DishesFeaturedSection, site: SiteDocument): FeaturedProps => {
  const dishes: FeaturedDish[] = section.content.items.flatMap(({ slug }) => {
    const entry = findMenuEntry(site, slug);
    const href = findDishPagePath(site, slug);
    if (!entry || !href) return [];
    return [
      {
        slug,
        name: entry.item.name,
        description: entry.item.description,
        priceLabel: formatMenuPrice(entry.item),
        href,
        image: resolveMedia(entry.item.image),
      },
    ];
  });

  return {
    id: section.id,
    title: section.content.title,
    intro: section.content.intro,
    action: resolveAction(section.content.action, site),
    dishes,
  };
};

export default {
  id: "dishes.featured",
  type: "dishes",
  variant: "featured",
  toProps,
  render: (section: DishesFeaturedSection, site: SiteDocument) => (
    <FeaturedView {...toProps(section, site)} />
  ),
} as const;
