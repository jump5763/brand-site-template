import type { SiteDocument, StoryTeaserSection } from "@/site-schema/generated/types";
import { resolveAction } from "@/site-schema/runtime/resolve-link";
import { resolveMedia } from "@/site-schema/runtime/resolve-media";
import TeaserView, { type TeaserProps } from "./view";

export const toProps = (section: StoryTeaserSection, site: SiteDocument): TeaserProps => ({
  id: section.id,
  title: section.content.title,
  intro: section.content.intro,
  action: resolveAction(section.content.action, site),
  image: resolveMedia(section.content.image),
  caption: section.content.caption,
});

export default {
  id: "story.teaser",
  type: "story",
  variant: "teaser",
  toProps,
  render: (section: StoryTeaserSection, site: SiteDocument) => (
    <TeaserView {...toProps(section, site)} />
  ),
} as const;
