import type { LegalDocumentSection } from "@/site-schema/generated/types";
import LegalDocumentView, { type LegalDocumentProps } from "./view";

export const toProps = (section: LegalDocumentSection): LegalDocumentProps => ({
  id: section.id,
  title: section.content.title,
  description: section.content.description,
  sections: section.content.sections,
});

export default {
  id: "legal.document",
  type: "legal",
  variant: "document",
  toProps,
  render: (section: LegalDocumentSection) => <LegalDocumentView {...toProps(section)} />,
} as const;
