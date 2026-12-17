import type { FaqPageSection } from "@/site-schema/generated/types";
import FaqPageView, { type FaqPageProps } from "./view";

export const toProps = (section: FaqPageSection): FaqPageProps => ({
  id: section.id,
  title: section.content.title,
  intro: section.content.intro,
  groups: section.content.groups.map((group) => ({
    title: group.title,
    questions: group.questions.map((entry) => ({
      question: entry.question,
      answer: entry.answer,
    })),
  })),
  note: section.content.note,
});

export default {
  id: "faq.page",
  type: "faq",
  variant: "page",
  toProps,
  render: (section: FaqPageSection) => <FaqPageView {...toProps(section)} />,
} as const;
