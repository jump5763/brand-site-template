import type { StoryPageSection } from "@/site-schema/generated/types";
import { resolveMedia } from "@/site-schema/runtime/resolve-media";
import StoryPageView, { type StoryPageProps } from "./view";

export const toProps = (section: StoryPageSection): StoryPageProps => {
  const content = section.content;
  const team = content.team;

  return {
    id: section.id,
    mark: content.mark,
    introLine: content.introLine,
    title: content.title,
    blocks: content.blocks.map((block) => ({
      title: block.title,
      body: block.body,
    })),
    featureImage: resolveMedia(content.featureImage),
    kitchen: {
      title: content.kitchen.title,
      description: content.kitchen.description,
      image: resolveMedia(content.kitchen.image),
    },
    team: team
      ? {
          title: team.title,
          intro: team.intro,
          members: team.members.map((member) => ({
            name: member.name,
            role: member.role,
            image: resolveMedia(member.image),
          })),
        }
      : undefined,
    note: content.note,
  };
};

export default {
  id: "story.page",
  type: "story",
  variant: "page",
  toProps,
  render: (section: StoryPageSection) => <StoryPageView {...toProps(section)} />,
} as const;
