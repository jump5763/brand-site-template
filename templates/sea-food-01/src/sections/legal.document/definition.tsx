import type { LegalDocumentSection } from "@/site-schema/generated/types";
import LegalDocumentView, { type LegalProps } from "./view";

export const toProps = (section: LegalDocumentSection): LegalProps => ({
  id: section.id,
  title: section.content.title,
  updated: section.content.updated,
  intro: section.content.intro,
  sections: section.content.sections.map((part) => ({
    id: part.id,
    heading: part.heading,
    paragraphs: [...part.paragraphs],
  })),
});

export default {
  id: "legal.document",
  type: "legal",
  variant: "document",
  toProps,
  render: (section: LegalDocumentSection) => (
    <LegalDocumentView {...toProps(section)} />
  ),
} as const;
