import type { StoryPreviewSection, SiteDocument } from "@/site-schema/generated/types";
import { resolveAction } from "@/site-schema/runtime/resolve-link";
import { resolveMedia } from "@/site-schema/runtime/resolve-media";
import StoryPreviewView, { type StoryPreviewProps } from "./view";

export const toProps = (
  section: StoryPreviewSection,
  site: SiteDocument,
): StoryPreviewProps => ({
  id: section.id,
  title: section.content.title,
  description: section.content.description,
  action: resolveAction(section.content.action, site),
  image: resolveMedia(section.content.image),
});

export default {
  id: "story.preview",
  type: "story",
  variant: "preview",
  toProps,
  render: (section: StoryPreviewSection, site: SiteDocument) => (
    <StoryPreviewView {...toProps(section, site)} />
  ),
} as const;
