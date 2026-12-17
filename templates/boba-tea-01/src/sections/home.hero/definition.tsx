import type { HomeHeroSection, SiteDocument } from "@/site-schema/generated/types";
import { resolveAction } from "@/site-schema/runtime/resolve-link";
import { resolveMedia } from "@/site-schema/runtime/resolve-media";
import HomeHeroView, { type HomeHeroProps } from "./view";

export const toProps = (section: HomeHeroSection, site: SiteDocument): HomeHeroProps => ({
  id: section.id,
  headlineLines: section.content.headlineLines,
  description: section.content.description,
  media: resolveMedia(section.content.media),
  action: resolveAction(section.content.action, site),
});

export default {
  id: "home.hero",
  type: "home",
  variant: "hero",
  toProps,
  render: (section: HomeHeroSection, site: SiteDocument) => (
    <HomeHeroView {...toProps(section, site)} />
  ),
} as const;
