import type { StoryTeamSection } from "@/site-schema/generated/types";
import { resolveMedia } from "@/site-schema/runtime/resolve-media";
import StoryTeamView, { type StoryTeamProps } from "./view";

export const toProps = (section: StoryTeamSection): StoryTeamProps => ({
  id: section.id,
  title: section.content.title,
  description: section.content.description,
  members: section.content.members.map((member) => ({
    name: member.name,
    role: member.role,
    image: resolveMedia(member.image),
  })),
});

export default {
  id: "story.team",
  type: "story",
  variant: "team",
  toProps,
  render: (section: StoryTeamSection) => <StoryTeamView {...toProps(section)} />,
} as const;
