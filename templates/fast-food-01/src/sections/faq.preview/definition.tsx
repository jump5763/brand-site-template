import type { FaqPreviewSection, SiteDocument } from "@/site-schema/generated/types";
import { resolveAction } from "@/site-schema/runtime/resolve-link";
import { getFaqGroups } from "@/site-schema/runtime/shared-content";
import FaqPreviewView, { type FaqPreviewProps } from "./view";

export const toProps = (
  section: FaqPreviewSection,
  site: SiteDocument,
): FaqPreviewProps => {
  const questions = getFaqGroups(site)
    .flatMap((group) => group.questions)
    .slice(0, section.content.limit);

  return {
    id: section.id,
    title: section.content.title,
    description: section.content.description,
    action: resolveAction(section.content.action, site),
    questions,
  };
};

export default {
  id: "faq.preview",
  type: "faq",
  variant: "preview",
  toProps,
  render: (section: FaqPreviewSection, site: SiteDocument) => (
    <FaqPreviewView {...toProps(section, site)} />
  ),
} as const;
