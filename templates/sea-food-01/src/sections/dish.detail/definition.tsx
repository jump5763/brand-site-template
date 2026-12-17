import type { DishDetailSection, SiteDocument } from "@/site-schema/generated/types";
import { resolveAction } from "@/site-schema/runtime/resolve-link";
import { resolveMedia } from "@/site-schema/runtime/resolve-media";
import {
  findDishPagePath,
  findMenuBoard,
  findMenuEntry,
  type MenuCategory,
} from "@/site-schema/runtime/site-catalog";
import { formatMenuPrice } from "@/lib/menu-price";
import DishView, { type DishProps, type DishRecommendation } from "./view";

export const toProps = (section: DishDetailSection, site: SiteDocument): DishProps => {
  const entry = findMenuEntry(site, section.content.slug);
  if (!entry) throw new Error(`MENU_ITEM_UNKNOWN: ${section.content.slug}`);
  const { category, item } = entry;
  const back = resolveAction(section.content.back, site);
  const board = findMenuBoard(site);

  // Recommendations start in the dish's own category, then wrap to the categories that follow.
  const categories: readonly MenuCategory[] = board ? board.content.categories : [];
  const categoryIndex = categories.findIndex((candidate) => candidate.id === category.id);
  const orderedCategories =
    categoryIndex <= 0
      ? categories
      : [...categories.slice(categoryIndex), ...categories.slice(0, categoryIndex)];

  const recommendations: DishRecommendation[] = orderedCategories
    .flatMap((menuCategory) => menuCategory.items)
    .filter((candidate) => candidate.slug !== section.content.slug)
    .flatMap((candidate) => {
      const href = findDishPagePath(site, candidate.slug);
      if (!href) return [];
      return [
        {
          slug: candidate.slug,
          name: candidate.name,
          priceLabel: formatMenuPrice(candidate),
          href,
          image: resolveMedia(candidate.image),
        },
      ];
    })
    .slice(0, 3);

  return {
    id: section.id,
    name: item.name,
    description: item.description,
    story: item.story,
    categoryName: category.name,
    priceLabel: formatMenuPrice(item),
    variants: item.variants,
    ingredients: item.ingredients,
    dietary: item.dietary,
    allergens: item.allergens,
    image: resolveMedia(item.image),
    backHref: `${back.href}#${category.id}`,
    backLabel: back.label,
    order: resolveAction(section.content.order, site),
    orderNote: section.content.orderNote,
    recommendations,
  };
};

export default {
  id: "dish.detail",
  type: "dish",
  variant: "detail",
  toProps,
  render: (section: DishDetailSection, site: SiteDocument) => (
    <DishView {...toProps(section, site)} />
  ),
} as const;
