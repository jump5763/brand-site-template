import type { FooterMainSection, SiteDocument } from "@/site-schema/generated/types";
import { resolveLinkTarget } from "@/site-schema/runtime/resolve-link";
import FooterMainView, { type FooterMainProps } from "./view";

export const toProps = (section: FooterMainSection, site: SiteDocument): FooterMainProps => ({
  id: section.id,
  brandName: section.content.brandName,
  navTitle: section.content.navTitle,
  contactTitle: section.content.contactTitle,
  socialTitle: section.content.socialTitle,
  phone: section.content.phone,
  email: section.content.email,
  addressLines: section.content.addressLines,
  hoursSummary: section.content.hoursSummary,
  copyright: section.content.copyright,
  links: section.content.links.map((link) => ({
    label: link.label,
    href: resolveLinkTarget(link.target, site),
  })),
  social: section.content.social.map((link) => ({
    label: link.label,
    href: resolveLinkTarget(link.target, site),
  })),
  legalLinks: section.content.legalLinks.map((link) => ({
    label: link.label,
    href: resolveLinkTarget(link.target, site),
  })),
  poweredBy: {
    label: section.content.poweredBy.label,
    href: resolveLinkTarget(section.content.poweredBy.target, site),
  },
});

export default {
  id: "footer.main",
  type: "footer",
  variant: "main",
  toProps,
  render: (section: FooterMainSection, site: SiteDocument) => (
    <FooterMainView {...toProps(section, site)} />
  ),
} as const;
