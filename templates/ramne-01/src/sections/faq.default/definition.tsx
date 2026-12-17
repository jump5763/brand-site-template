import type {
  FaqDefaultSection,
  SiteDocument,
} from "@/site-schema/generated/types";
import { resolveAction } from "@/site-schema/runtime/resolve-link";
import FaqView, { type FaqProps } from "./view";

export const toProps = (
  section: FaqDefaultSection,
  site: SiteDocument,
): FaqProps => ({
  id: section.id,
  title: section.content.title,
  intro: section.content.intro,
  items: section.content.items.map((item) => ({
    question: item.question,
    answer: item.answer,
    action: item.action ? resolveAction(item.action, site) : undefined,
  })),
});

export default {
  id: "faq.default",
  type: "faq",
  variant: "default",
  toProps,
  render: (section: FaqDefaultSection, site: SiteDocument) => (
    <FaqView {...toProps(section, site)} />
  ),
} as const;
