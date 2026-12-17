import type { StoryEditorialSection } from "@/site-schema/generated/types";
import { resolveMedia } from "@/site-schema/runtime/resolve-media";
import StoryEditorialView, { type StoryEditorialProps } from "./view";

export const toProps = (section: StoryEditorialSection): StoryEditorialProps => ({
  id: section.id,
  title: section.content.title,
  paragraphs: section.content.paragraphs,
  caption: section.content.caption,
  media: resolveMedia(section.content.media),
});

export default {
  id: "story.editorial",
  type: "story",
  variant: "editorial",
  toProps,
  render: (section: StoryEditorialSection) => <StoryEditorialView {...toProps(section)} />,
} as const;
