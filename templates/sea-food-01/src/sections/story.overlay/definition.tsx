import type { SiteDocument, StoryOverlaySection } from "@/site-schema/generated/types";
import { resolveAction } from "@/site-schema/runtime/resolve-link";
import { resolveMedia } from "@/site-schema/runtime/resolve-media";
import StoryOverlayView from "./view";

export default {
  id: "story.overlay",
  type: "story",
  variant: "overlay",
  render: (section: StoryOverlaySection, site: SiteDocument) => (
    <StoryOverlayView
      id={section.id}
      title={section.content.title}
      paragraphs={section.content.paragraphs}
      action={resolveAction(section.content.action, site)}
      image={resolveMedia(section.content.image)}
      detailImage={resolveMedia(section.content.detailImage)}
    />
  ),
} as const;
