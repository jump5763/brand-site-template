import type { StoryTimelineSection } from "@/site-schema/generated/types";
import { resolveMedia } from "@/site-schema/runtime/resolve-media";
import TimelineView, { type TimelineProps } from "./view";

export const toProps = (section: StoryTimelineSection): TimelineProps => ({
  id: section.id,
  title: section.content.title,
  intro: section.content.intro,
  ...(section.content.image ? { image: resolveMedia(section.content.image) } : {}),
  caption: section.content.caption,
  entries: section.content.entries,
});

export default {
  id: "story.timeline",
  type: "story",
  variant: "timeline",
  toProps,
  render: (section: StoryTimelineSection) => <TimelineView {...toProps(section)} />,
} as const;
