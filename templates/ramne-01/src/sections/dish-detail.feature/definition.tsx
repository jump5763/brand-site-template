import type {
  DishDetailFeatureSection,
  SiteDocument,
} from "@/site-schema/generated/types";
import { resolveAction } from "@/site-schema/runtime/resolve-link";
import { resolveMedia } from "@/site-schema/runtime/resolve-media";
import DishDetailView, { type DishDetailProps } from "./view";

export const toProps = (
  section: DishDetailFeatureSection,
  site: SiteDocument,
): DishDetailProps => ({
  id: section.id,
  categoryLabel: section.content.categoryLabel,
  name: section.content.name,
  price: section.content.price,
  priceNote: section.content.priceNote,
  description: section.content.description,
  story: section.content.story,
  orderNote: section.content.orderNote,
  backAction: resolveAction(section.content.backAction, site),
  orderAction: resolveAction(section.content.orderAction, site),
  gallery: section.content.gallery.map((media) => resolveMedia(media)),
});

export default {
  id: "dish-detail.feature",
  type: "dish-detail",
  variant: "feature",
  toProps,
  render: (section: DishDetailFeatureSection, site: SiteDocument) => (
    <DishDetailView {...toProps(section, site)} />
  ),
} as const;
