import type { HeaderCompactSection, SiteDocument } from "@/site-schema/generated/types";
import { resolveAction, resolveLinkTarget } from "@/site-schema/runtime/resolve-link";
import HeaderView, { type HeaderProps } from "./view";

export const toProps = (section: HeaderCompactSection, site: SiteDocument): HeaderProps => ({
  id: section.id,
  brandName: section.content.brandName,
  brandHref: resolveLinkTarget(section.content.brandTarget, site),
  navLabel: section.content.navLabel,
  mobileNavLabel: section.content.mobileNavLabel,
  toggleLabel: section.content.toggleLabel,
  closeLabel: section.content.closeLabel,
  items: section.content.items.map((item) => ({
    id: item.id,
    label: item.label,
    href: resolveLinkTarget(item.target, site),
  })),
  order: resolveAction(section.content.order, site),
});

export default {
  id: "header.compact",
  type: "header",
  variant: "compact",
  toProps,
  render: (section: HeaderCompactSection, site: SiteDocument) => (
    <HeaderView {...toProps(section, site)} />
  ),
} as const;
