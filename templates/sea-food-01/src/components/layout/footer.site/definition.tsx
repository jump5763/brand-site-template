import type { FooterSiteSection, SiteDocument } from "@/site-schema/generated/types";
import { resolveAction, resolveLinkTarget } from "@/site-schema/runtime/resolve-link";
import { resolveMedia } from "@/site-schema/runtime/resolve-media";
import FooterView, { type FooterProps } from "./view";

export const toProps = (section: FooterSiteSection, site: SiteDocument): FooterProps => ({
  id: section.id,
  brandName: section.content.brandName,
  navLabel: section.content.navLabel,
  image: resolveMedia(section.content.image),
  details: section.content.details.map((detail) => ({
    title: detail.title,
    lines: detail.lines,
  })),
  action: resolveAction(section.content.action, site),
  links: section.content.links.map((link) => ({
    label: link.label,
    href: resolveLinkTarget(link.target, site),
  })),
  legalLinks: section.content.legalLinks.map((link) => ({
    label: link.label,
    href: resolveLinkTarget(link.target, site),
  })),
  note: section.content.note,
});

export default {
  id: "footer.site",
  type: "footer",
  variant: "site",
  toProps,
  render: (section: FooterSiteSection, site: SiteDocument) => (
    <FooterView {...toProps(section, site)} />
  ),
} as const;
