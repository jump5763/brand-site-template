import type { HeroEditorialSection, SiteDocument } from "@/site-schema/generated/types";
import { resolveAction } from "@/site-schema/runtime/resolve-link";
import { resolveMedia } from "@/site-schema/runtime/resolve-media";
import HeroView, { type HeroProps } from "./view";

export const toProps = (section: HeroEditorialSection, site: SiteDocument): HeroProps => ({
  id: section.id,
  eyebrow: section.content.eyebrow,
  title: section.content.title,
  description: section.content.description,
  actions: section.content.actions.map((action) => resolveAction(action, site)),
  primaryImage: resolveMedia(section.content.primaryImage),
  secondaryImage: resolveMedia(section.content.secondaryImage),
});

export default {
  id: "hero.editorial",
  type: "hero",
  variant: "editorial",
  toProps,
  render: (section: HeroEditorialSection, site: SiteDocument) => (
    <HeroView {...toProps(section, site)} />
  ),
} as const;
