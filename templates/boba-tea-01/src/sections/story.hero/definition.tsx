import type { StoryHeroSection } from "@/site-schema/generated/types";
import { resolveMedia } from "@/site-schema/runtime/resolve-media";
import StoryHeroView, { type StoryHeroProps } from "./view";

export const toProps = (section: StoryHeroSection): StoryHeroProps => ({
  id: section.id,
  titleLines: section.content.titleLines,
  intro: section.content.intro,
  media: resolveMedia(section.content.media),
});

export default {
  id: "story.hero",
  type: "story",
  variant: "hero",
  toProps,
  render: (section: StoryHeroSection) => <StoryHeroView {...toProps(section)} />,
} as const;
