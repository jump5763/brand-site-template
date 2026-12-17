import type { MenuItemSection, SiteDocument } from "@/site-schema/generated/types";
import { resolveAction, resolveLinkTarget } from "@/site-schema/runtime/resolve-link";
import { resolveMedia } from "@/site-schema/runtime/resolve-media";
import MenuItemView, { type MenuItemProps } from "./view";

export const toProps = (section: MenuItemSection, site: SiteDocument): MenuItemProps => ({
  id: section.id,
  name: section.content.name,
  categoryHref: resolveLinkTarget(section.content.categoryTarget, site),
  backLabel: section.content.backLabel,
  description: section.content.description,
  price: section.content.price,
  badge: section.content.badge,
  image: resolveMedia(section.content.image),
  orderAction: resolveAction(section.content.orderAction, site),
});

export default {
  id: "menu.item",
  type: "menu",
  variant: "item",
  toProps,
  render: (section: MenuItemSection, site: SiteDocument) => (
    <MenuItemView {...toProps(section, site)} />
  ),
} as const;
