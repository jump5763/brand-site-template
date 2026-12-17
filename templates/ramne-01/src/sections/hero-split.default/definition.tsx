import type {
  HeroSplitDefaultSection,
  SiteDocument,
} from "@/site-schema/generated/types";
import { resolveMedia } from "@/site-schema/runtime/resolve-media";
import { resolveAction } from "@/site-schema/runtime/resolve-link";
import HeroSplitView, { type HeroSplitProps } from "./view";

export const toProps = (
  section: HeroSplitDefaultSection,
  site: SiteDocument,
): HeroSplitProps => {
  const content = section.content;
  return {
    id: section.id,
    headline: content.headline,
    panelSide: content.panelSide,
    fullScreen: content.fullScreen ?? false,
    image: resolveMedia(content.image),
    poster: content.posterImage
      ? {
          media: resolveMedia(content.posterImage),
          caption: content.posterCaption,
          mark: content.posterMark,
        }
      : undefined,
    cornerLabels: content.cornerLabels ?? [],
    panel:
      content.panelBody && content.panelAction
        ? {
            body: content.panelBody,
            action: resolveAction(content.panelAction, site),
          }
        : undefined,
    overlay: content.overlay
      ? {
          intro: content.overlay.intro,
          action: resolveAction(content.overlay.action, site),
        }
      : undefined,
  };
};

export default {
  id: "hero-split.default",
  type: "hero-split",
  variant: "default",
  toProps,
  render: (section: HeroSplitDefaultSection, site: SiteDocument) => (
    <HeroSplitView {...toProps(section, site)} />
  ),
} as const;
