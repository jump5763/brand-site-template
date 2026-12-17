import type { MenuBoardSection, SiteDocument } from "@/site-schema/generated/types";
import { findDishPagePath } from "@/site-schema/runtime/site-catalog";
import { formatMenuPrice } from "@/lib/menu-price";
import MenuView, { type MenuCategoryView, type MenuProps } from "./view";

export const toProps = (section: MenuBoardSection, site: SiteDocument): MenuProps => {
  const categories: MenuCategoryView[] = section.content.categories.map((category) => ({
    id: category.id,
    name: category.name,
    intro: category.intro,
    items: category.items.map((item) => {
      const href = findDishPagePath(site, item.slug);
      if (!href) throw new Error(`MENU_ITEM_PAGE_MISSING: ${item.slug}`);
      return {
        slug: item.slug,
        name: item.name,
        description: item.description,
        priceLabel: formatMenuPrice(item),
        href,
      };
    }),
  }));

  return {
    id: section.id,
    title: section.content.title,
    intro: section.content.intro,
    navLabel: section.content.navLabel,
    categories,
  };
};

export default {
  id: "menu.board",
  type: "menu",
  variant: "board",
  toProps,
  render: (section: MenuBoardSection, site: SiteDocument) => (
    <MenuView {...toProps(section, site)} />
  ),
} as const;
