import type { FaqContactSection } from "@/site-schema/generated/types";
import FaqContactView, { type FaqContactProps } from "./view";

export const toProps = (section: FaqContactSection): FaqContactProps => ({
  id: section.id,
  title: section.content.title,
  body: section.content.body,
  email: section.content.email,
  phone: section.content.phone,
  note: section.content.note,
});

export default {
  id: "faq.contact",
  type: "faq",
  variant: "contact",
  toProps,
  render: (section: FaqContactSection) => <FaqContactView {...toProps(section)} />,
} as const;
