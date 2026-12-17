import type { StoryPanelSection } from "@/site-schema/generated/types";
import { resolveMedia } from "@/site-schema/runtime/resolve-media";
import StoryPanelView, { type StoryPanelProps } from "./view";

export const toProps = (section: StoryPanelSection): StoryPanelProps => ({
  id: section.id,
  title: section.content.title,
  paragraphs: section.content.paragraphs,
  media: resolveMedia(section.content.media),
});

export default {
  id: "story.panel",
  type: "story",
  variant: "panel",
  toProps,
  render: (section: StoryPanelSection) => <StoryPanelView {...toProps(section)} />,
} as const;
