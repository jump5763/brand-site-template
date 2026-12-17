import type { LegalPageSection } from "@/site-schema/generated/types";
import LegalPageView, { type LegalPageProps } from "./view";

export const toProps = (section: LegalPageSection): LegalPageProps => ({
  id: section.id,
  title: section.content.title,
  intro: section.content.intro,
  clauses: section.content.sections.map((entry) => ({
    title: entry.title,
    paragraphs: entry.paragraphs,
  })),
  note: section.content.note,
});

export default {
  id: "legal.page",
  type: "legal",
  variant: "page",
  toProps,
  render: (section: LegalPageSection) => <LegalPageView {...toProps(section)} />,
} as const;
