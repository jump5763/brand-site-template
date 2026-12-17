import type { HomeFeaturedSection, SiteDocument } from "@/site-schema/generated/types";
import { resolveAction, resolveLinkTarget } from "@/site-schema/runtime/resolve-link";
import { resolveMedia } from "@/site-schema/runtime/resolve-media";
import HomeFeaturedView, { type HomeFeaturedProps } from "./view";

export const toProps = (section: HomeFeaturedSection, site: SiteDocument): HomeFeaturedProps => ({
  id: section.id,
  title: section.content.title,
  description: section.content.description,
  itemActionLabel: section.content.itemActionLabel,
  action: resolveAction(section.content.action, site),
  items: section.content.items.map((item) => ({
    name: item.name,
    description: item.description,
    price: item.price,
    badge: item.badge,
    image: resolveMedia(item.image),
    href: resolveLinkTarget(item.target, site),
  })),
});

export default {
  id: "home.featured",
  type: "home",
  variant: "featured",
  toProps,
  render: (section: HomeFeaturedSection, site: SiteDocument) => (
    <HomeFeaturedView {...toProps(section, site)} />
  ),
} as const;
