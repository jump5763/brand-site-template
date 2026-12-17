import type { FaqSplitSection, SiteDocument } from "@/site-schema/generated/types";
import { resolveAction } from "@/site-schema/runtime/resolve-link";
import { findFaqItems } from "@/site-schema/runtime/site-catalog";
import SplitView from "./view";

export default {
  id: "faq.split",
  type: "faq",
  variant: "split",
  render: (section: FaqSplitSection, site: SiteDocument) => (
    <SplitView
      id={section.id}
      title={section.content.title}
      intro={section.content.intro}
      items={findFaqItems(site, section.content.itemIds).map(({ item }) => ({
        id: item.id,
        question: item.question,
        answer: item.answer,
        ...(item.link ? { link: resolveAction(item.link, site) } : {}),
      }))}
      allFaq={resolveAction(section.content.allFaq, site)}
    />
  ),
} as const;
