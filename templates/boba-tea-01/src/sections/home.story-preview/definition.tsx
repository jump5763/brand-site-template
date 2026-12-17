import type { HomeStoryPreviewSection, SiteDocument } from "@/site-schema/generated/types";
import { resolveAction } from "@/site-schema/runtime/resolve-link";
import HomeStoryPreviewView, { type HomeStoryPreviewProps } from "./view";

export const toProps = (
  section: HomeStoryPreviewSection,
  site: SiteDocument,
): HomeStoryPreviewProps => ({
  id: section.id,
  titleLines: section.content.titleLines,
  body: section.content.body,
  action: resolveAction(section.content.action, site),
});

export default {
  id: "home.story-preview",
  type: "home",
  variant: "story-preview",
  toProps,
  render: (section: HomeStoryPreviewSection, site: SiteDocument) => (
    <HomeStoryPreviewView {...toProps(section, site)} />
  ),
} as const;
