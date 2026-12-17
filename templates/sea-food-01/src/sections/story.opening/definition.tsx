import type { StoryOpeningSection } from "@/site-schema/generated/types";
import { resolveMedia } from "@/site-schema/runtime/resolve-media";
import OpeningView, { type OpeningProps } from "./view";

export const toProps = (section: StoryOpeningSection): OpeningProps => ({
  id: section.id,
  emblem: resolveMedia(section.content.emblem),
  title: section.content.title,
  intro: section.content.intro,
});

export default {
  id: "story.opening",
  type: "story",
  variant: "opening",
  toProps,
  render: (section: StoryOpeningSection) => <OpeningView {...toProps(section)} />,
} as const;
