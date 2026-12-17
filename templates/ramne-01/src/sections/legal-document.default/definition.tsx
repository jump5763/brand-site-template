import type { LegalDocumentDefaultSection } from "@/site-schema/generated/types";
import LegalDocumentView, { type LegalDocumentProps } from "./view";

export const toProps = (
  section: LegalDocumentDefaultSection,
): LegalDocumentProps => ({
  id: section.id,
  title: section.content.title,
  updatedLabel: section.content.updatedLabel,
  intro: section.content.intro,
  blocks: section.content.blocks,
});

export default {
  id: "legal-document.default",
  type: "legal-document",
  variant: "default",
  toProps,
  render: (section: LegalDocumentDefaultSection) => (
    <LegalDocumentView {...toProps(section)} />
  ),
} as const;
