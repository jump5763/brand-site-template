import type { FaqIndexSection, SiteDocument } from "@/site-schema/generated/types";
import { resolveAction } from "@/site-schema/runtime/resolve-link";
import FaqView, { type FaqGroupView, type FaqProps } from "./view";

export const toProps = (section: FaqIndexSection, site: SiteDocument): FaqProps => {
  const groups: FaqGroupView[] = section.content.groups.map((group) => ({
    id: group.id,
    name: group.name,
    items: group.items.map((item) => ({
      id: item.id,
      question: item.question,
      answer: item.answer,
      ...(item.link ? { link: resolveAction(item.link, site) } : {}),
    })),
  }));

  return {
    id: section.id,
    title: section.content.title,
    intro: section.content.intro,
    groups,
    contact: section.content.contact,
  };
};

export default {
  id: "faq.index",
  type: "faq",
  variant: "index",
  toProps,
  render: (section: FaqIndexSection, site: SiteDocument) => (
    <FaqView {...toProps(section, site)} />
  ),
} as const;
