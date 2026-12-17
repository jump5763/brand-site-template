import type { FaqPreviewSection, SiteDocument } from "@/site-schema/generated/types";
import { resolveAction } from "@/site-schema/runtime/resolve-link";
import FaqPreviewView, { type FaqPreviewProps } from "./view";

export const toProps = (section: FaqPreviewSection, site: SiteDocument): FaqPreviewProps => ({
  id: section.id,
  title: section.content.title,
  description: section.content.description,
  items: section.content.items,
  action: resolveAction(section.content.action, site),
});

export default {
  id: "faq.preview",
  type: "faq",
  variant: "preview",
  toProps,
  render: (section: FaqPreviewSection, site: SiteDocument) => (
    <FaqPreviewView {...toProps(section, site)} />
  ),
} as const;
