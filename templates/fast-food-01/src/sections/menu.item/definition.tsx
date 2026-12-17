import type { MenuItemSection, SiteDocument } from "@/site-schema/generated/types";
import { resolveAction } from "@/site-schema/runtime/resolve-link";
import { resolveMedia } from "@/site-schema/runtime/resolve-media";
import { findMenuItem, getMenuCatalog } from "@/site-schema/runtime/shared-content";
import MenuItemView, { type MenuItemProps } from "./view";

export const toProps = (section: MenuItemSection, site: SiteDocument): MenuItemProps => {
  const menu = getMenuCatalog(site);
  const orderAction = resolveAction(menu.content.action, site);
  const location = findMenuItem(site, section.content.slug);

  if (!location) {
    return {
      id: section.id,
      menuPath: menu.path,
      orderAction,
      item: null,
    };
  }

  const { category, item } = location;

  return {
    id: section.id,
    menuPath: menu.path,
    orderAction,
    item: {
      slug: item.slug,
      name: item.name,
      description: item.description,
      price: item.price,
      image: resolveMedia(item.image),
      categoryTitle: category.title,
      backHref: `${menu.path}#${category.slug}`,
      story: item.story,
    },
  };
};

export default {
  id: "menu.item",
  type: "menu",
  variant: "item",
  toProps,
  render: (section: MenuItemSection, site: SiteDocument) => (
    <MenuItemView {...toProps(section, site)} />
  ),
} as const;
