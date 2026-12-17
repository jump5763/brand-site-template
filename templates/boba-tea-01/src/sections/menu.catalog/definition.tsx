import type { MenuCatalogSection, SiteDocument } from "@/site-schema/generated/types";
import { resolveLinkTarget } from "@/site-schema/runtime/resolve-link";
import { resolveMedia } from "@/site-schema/runtime/resolve-media";
import MenuCatalogView, { type MenuCatalogProps } from "./view";

export const toProps = (section: MenuCatalogSection, site: SiteDocument): MenuCatalogProps => ({
  id: section.id,
  labels: section.content.labels,
  category: {
    name: section.content.category.name,
    description: section.content.category.description,
    items: section.content.category.items.map((item) => ({
      name: item.name,
      description: item.description,
      price: item.price,
      badge: item.badge,
      image: resolveMedia(item.image),
      href: resolveLinkTarget(item.target, site),
    })),
  },
});

export default {
  id: "menu.catalog",
  type: "menu",
  variant: "catalog",
  toProps,
  render: (section: MenuCatalogSection, site: SiteDocument) => (
    <MenuCatalogView {...toProps(section, site)} />
  ),
} as const;
