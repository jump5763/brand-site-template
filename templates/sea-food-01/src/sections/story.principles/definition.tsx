import type { SiteDocument, StoryPrinciplesSection } from "@/site-schema/generated/types";
import { resolveAction } from "@/site-schema/runtime/resolve-link";
import PrinciplesView, { type PrinciplesProps } from "./view";

export const toProps = (section: StoryPrinciplesSection, site: SiteDocument): PrinciplesProps => ({
  id: section.id,
  label: section.content.label,
  statement: section.content.statement,
  items: section.content.items.map((item) => ({
    title: item.title,
    description: item.description,
    action: item.action ? resolveAction(item.action, site) : undefined,
  })),
});

export default {
  id: "story.principles",
  type: "story",
  variant: "principles",
  toProps,
  render: (section: StoryPrinciplesSection, site: SiteDocument) => (
    <PrinciplesView {...toProps(section, site)} />
  ),
} as const;
