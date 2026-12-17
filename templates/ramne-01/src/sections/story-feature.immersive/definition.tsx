import type {
  SiteDocument,
  StoryFeatureImmersiveSection,
} from "@/site-schema/generated/types";
import { resolveMedia } from "@/site-schema/runtime/resolve-media";
import { resolveVideo } from "@/site-schema/runtime/resolve-video";
import { resolveAction } from "@/site-schema/runtime/resolve-link";
import StoryFeatureView, { type StoryFeatureProps } from "./view";

export const toProps = (
  section: StoryFeatureImmersiveSection,
  site: SiteDocument,
): StoryFeatureProps => ({
  id: section.id,
  title: section.content.title,
  image: resolveMedia(section.content.image),
  video: section.content.video
    ? resolveVideo(section.content.video)
    : undefined,
  body: section.content.body,
  action: resolveAction(section.content.action, site),
});

export default {
  id: "story-feature.immersive",
  type: "story-feature",
  variant: "immersive",
  toProps,
  render: (section: StoryFeatureImmersiveSection, site: SiteDocument) => (
    <StoryFeatureView {...toProps(section, site)} />
  ),
} as const;
