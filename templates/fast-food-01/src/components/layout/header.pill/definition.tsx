import type { HeaderPillSection, SiteDocument } from "@/site-schema/generated/types";
import { resolveAction } from "@/site-schema/runtime/resolve-link";
import HeaderPillView, { type HeaderPillProps } from "./view";

export const toProps = (
  section: HeaderPillSection,
  site: SiteDocument,
): HeaderPillProps => ({
  id: section.id,
  brandName: section.content.brandName,
  navigation: section.content.navigation.map((item) => ({
    label: item.label,
    href: resolveAction({ label: item.label, target: item.target }, site).href,
  })),
  action: resolveAction(section.content.action, site),
});

export default {
  id: "header.pill",
  type: "header",
  variant: "pill",
  toProps,
  render: (section: HeaderPillSection, site: SiteDocument) => (
    <HeaderPillView {...toProps(section, site)} />
  ),
} as const;
