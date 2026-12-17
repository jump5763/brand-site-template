import type { DishesPairSection, SiteDocument } from "@/site-schema/generated/types";
import { resolveAction } from "@/site-schema/runtime/resolve-link";
import { resolveMedia } from "@/site-schema/runtime/resolve-media";
import { findDishPagePath, findMenuEntry } from "@/site-schema/runtime/site-catalog";
import PairView, { type PairDish } from "./view";

export default {
  id: "dishes.pair",
  type: "dishes",
  variant: "pair",
  render: (section: DishesPairSection, site: SiteDocument) => {
    const dishes: PairDish[] = section.content.items.flatMap(({ slug }) => {
      const entry = findMenuEntry(site, slug);
      const href = findDishPagePath(site, slug);
      if (!entry || !href) return [];
      return [
        {
          slug,
          name: entry.item.name,
          description: entry.item.description,
          href,
          image: resolveMedia(entry.item.image),
        },
      ];
    });

    return (
      <PairView
        id={section.id}
        title={section.content.title}
        intro={section.content.intro}
        action={resolveAction(section.content.action, site)}
        dishes={dishes}
      />
    );
  },
} as const;
