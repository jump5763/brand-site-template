import type { EditorialStoryCenteredSection } from "@/site-schema/generated/types";
import EditorialStoryView, { type EditorialStoryProps } from "./view";

export const toProps = (
  section: EditorialStoryCenteredSection,
): EditorialStoryProps => ({
  id: section.id,
  title: section.content.title,
  paragraphs: section.content.paragraphs,
  signature: section.content.signature,
});

export default {
  id: "editorial-story.centered",
  type: "editorial-story",
  variant: "centered",
  toProps,
  render: (section: EditorialStoryCenteredSection) => (
    <EditorialStoryView {...toProps(section)} />
  ),
} as const;
