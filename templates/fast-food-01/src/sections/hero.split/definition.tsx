import type { HeroSplitSection, SiteDocument } from "@/site-schema/generated/types";
import { resolveAction } from "@/site-schema/runtime/resolve-link";
import { resolveMedia } from "@/site-schema/runtime/resolve-media";
import HeroSplitView, { type HeroSplitProps } from "./view";

export const toProps = (section: HeroSplitSection, site: SiteDocument): HeroSplitProps => ({
  id: section.id,
  headline: section.content.headline,
  description: section.content.description,
  action: resolveAction(section.content.action, site),
  image: resolveMedia(section.content.image),
  stripPhrase: section.content.stripPhrase,
  stripNote: section.content.stripNote,
});

export default {
  id: "hero.split",
  type: "hero",
  variant: "split",
  toProps,
  render: (section: HeroSplitSection, site: SiteDocument) => (
    <HeroSplitView {...toProps(section, site)} />
  ),
} as const;
