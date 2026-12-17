import type { FaqPreviewSection, SiteDocument } from "@/site-schema/generated/types";
import { resolveAction } from "@/site-schema/runtime/resolve-link";
import { findFaqItems } from "@/site-schema/runtime/site-catalog";
import PreviewView, { type FaqPreviewProps } from "./view";

export const toProps = (section: FaqPreviewSection, site: SiteDocument): FaqPreviewProps => ({
  id: section.id,
  title: section.content.title,
  intro: section.content.intro,
  items: findFaqItems(site, section.content.itemIds).map(({ item }) => ({
    id: item.id,
    question: item.question,
    answer: item.answer,
    ...(item.link ? { link: resolveAction(item.link, site) } : {}),
  })),
});

export default {
  id: "faq.preview",
  type: "faq",
  variant: "preview",
  toProps,
  render: (section: FaqPreviewSection, site: SiteDocument) => (
    <PreviewView {...toProps(section, site)} />
  ),
} as const;
