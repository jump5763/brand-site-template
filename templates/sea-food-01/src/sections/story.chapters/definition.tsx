import type { StoryChaptersSection } from "@/site-schema/generated/types";
import { resolveMedia } from "@/site-schema/runtime/resolve-media";
import ChaptersView, { type ChaptersProps } from "./view";

export const toProps = (section: StoryChaptersSection): ChaptersProps => ({
  id: section.id,
  label: section.content.label,
  lead: section.content.lead,
  image: resolveMedia(section.content.image),
  chapters: section.content.chapters.map((chapter) => ({
    title: chapter.title,
    paragraph: chapter.paragraph,
  })),
});

export default {
  id: "story.chapters",
  type: "story",
  variant: "chapters",
  toProps,
  render: (section: StoryChaptersSection) => <ChaptersView {...toProps(section)} />,
} as const;
