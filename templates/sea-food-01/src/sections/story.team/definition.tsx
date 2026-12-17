import type { StoryTeamSection } from "@/site-schema/generated/types";
import TeamView, { type TeamProps } from "./view";

export const toProps = (section: StoryTeamSection): TeamProps => ({
  id: section.id,
  title: section.content.title,
  intro: section.content.intro,
  members: section.content.members,
});

export default {
  id: "story.team",
  type: "story",
  variant: "team",
  toProps,
  render: (section: StoryTeamSection) => <TeamView {...toProps(section)} />,
} as const;
