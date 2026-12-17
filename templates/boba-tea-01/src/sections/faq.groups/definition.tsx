import type { FaqGroupsSection } from "@/site-schema/generated/types";
import FaqGroupsView, { type FaqGroupsProps } from "./view";

export const toProps = (section: FaqGroupsSection): FaqGroupsProps => ({
  id: section.id,
  groups: section.content.groups,
});

export default {
  id: "faq.groups",
  type: "faq",
  variant: "groups",
  toProps,
  render: (section: FaqGroupsSection) => <FaqGroupsView {...toProps(section)} />,
} as const;
