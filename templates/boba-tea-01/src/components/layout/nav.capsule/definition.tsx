import type { NavCapsuleSection, SiteDocument } from "@/site-schema/generated/types";
import { resolveAction, resolveLinkTarget } from "@/site-schema/runtime/resolve-link";
import NavCapsuleView, { type NavCapsuleProps } from "./view";

export const toProps = (section: NavCapsuleSection, site: SiteDocument): NavCapsuleProps => ({
  id: section.id,
  brandName: section.content.brandName,
  menuLabel: section.content.menuLabel,
  menuTitle: section.content.menuTitle,
  links: section.content.links.map((link) => ({
    label: link.label,
    href: resolveLinkTarget(link.target, site),
  })),
  orderAction: resolveAction(section.content.orderAction, site),
});

export default {
  id: "nav.capsule",
  type: "nav",
  variant: "capsule",
  toProps,
  render: (section: NavCapsuleSection, site: SiteDocument) => (
    <NavCapsuleView {...toProps(section, site)} />
  ),
} as const;
