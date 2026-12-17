import type { MenuCatalogSection, SiteDocument } from "@/site-schema/generated/types";
import { resolveAction } from "@/site-schema/runtime/resolve-link";
import { resolveMedia } from "@/site-schema/runtime/resolve-media";
import { getMenuCatalog } from "@/site-schema/runtime/shared-content";
import MenuCatalogView, { type MenuCatalogProps } from "./view";

export const toProps = (
  section: MenuCatalogSection,
  site: SiteDocument,
): MenuCatalogProps => {
  const menuPath = getMenuCatalog(site).path;

  return {
    id: section.id,
    title: section.content.title,
    intro: section.content.intro,
    action: resolveAction(section.content.action, site),
    heroImage: resolveMedia(section.content.heroImage),
    categories: section.content.categories.map((category) => ({
      slug: category.slug,
      title: category.title,
      note: category.note,
      items: category.items.map((item) => ({
        slug: item.slug,
        name: item.name,
        description: item.description,
        price: item.price,
        href: `${menuPath}/${item.slug}`,
      })),
    })),
  };
};

export default {
  id: "menu.catalog",
  type: "menu",
  variant: "catalog",
  toProps,
  render: (section: MenuCatalogSection, site: SiteDocument) => (
    <MenuCatalogView {...toProps(section, site)} />
  ),
} as const;
