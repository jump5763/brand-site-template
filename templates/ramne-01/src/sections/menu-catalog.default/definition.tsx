import type {
  MenuCatalogDefaultSection,
  SiteDocument,
} from "@/site-schema/generated/types";
import { resolveAction } from "@/site-schema/runtime/resolve-link";
import { resolveMedia } from "@/site-schema/runtime/resolve-media";
import MenuCatalogView, { type MenuCatalogProps } from "./view";

export const toProps = (
  section: MenuCatalogDefaultSection,
  site: SiteDocument,
): MenuCatalogProps => ({
  id: section.id,
  title: section.content.title,
  intro: section.content.intro,
  categories: section.content.categories.map((category) => ({
    id: category.id,
    label: category.label,
    items: category.items.map((item) => ({
      name: item.name,
      description: item.description,
      price: item.price,
      media: resolveMedia(item.image),
      href: item.action ? resolveAction(item.action, site).href : undefined,
    })),
  })),
});

export default {
  id: "menu-catalog.default",
  type: "menu-catalog",
  variant: "default",
  toProps,
  render: (section: MenuCatalogDefaultSection, site: SiteDocument) => (
    <MenuCatalogView {...toProps(section, site)} />
  ),
} as const;
