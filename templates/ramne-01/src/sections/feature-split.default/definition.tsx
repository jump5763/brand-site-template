import type {
  FeatureSplitDefaultSection,
  SiteDocument,
} from "@/site-schema/generated/types";
import { resolveMedia } from "@/site-schema/runtime/resolve-media";
import { resolveAction } from "@/site-schema/runtime/resolve-link";
import FeatureSplitView, { type FeatureSplitProps } from "./view";

export const toProps = (
  section: FeatureSplitDefaultSection,
  site: SiteDocument,
): FeatureSplitProps => ({
  id: section.id,
  title: section.content.title,
  body: section.content.body,
  action: resolveAction(section.content.action, site),
  image: resolveMedia(section.content.image),
});

export default {
  id: "feature-split.default",
  type: "feature-split",
  variant: "default",
  toProps,
  render: (section: FeatureSplitDefaultSection, site: SiteDocument) => (
    <FeatureSplitView {...toProps(section, site)} />
  ),
} as const;
