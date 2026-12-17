import type { FeaturedPosterSection, SiteDocument } from "@/site-schema/generated/types";
import { resolveAction } from "@/site-schema/runtime/resolve-link";
import { resolveMedia } from "@/site-schema/runtime/resolve-media";
import { findMenuItem, getMenuCatalog } from "@/site-schema/runtime/shared-content";
import FeaturedPosterView, { type FeaturedPosterProps } from "./view";

export const toProps = (
  section: FeaturedPosterSection,
  site: SiteDocument,
): FeaturedPosterProps => {
  const menu = getMenuCatalog(site);
  const items = section.content.items.flatMap((entry) => {
    const found = findMenuItem(site, entry.slug);
    if (!found) return [];
    return [
      {
        slug: found.item.slug,
        name: found.item.name,
        description: found.item.description,
        price: found.item.price,
        image: resolveMedia(found.item.image),
        href: `${menu.path}/${found.item.slug}`,
      },
    ];
  });

  return {
    id: section.id,
    title: section.content.title,
    intro: section.content.intro,
    action: resolveAction(section.content.action, site),
    items,
  };
};

export default {
  id: "featured.poster",
  type: "featured",
  variant: "poster",
  toProps,
  render: (section: FeaturedPosterSection, site: SiteDocument) => (
    <FeaturedPosterView {...toProps(section, site)} />
  ),
} as const;
