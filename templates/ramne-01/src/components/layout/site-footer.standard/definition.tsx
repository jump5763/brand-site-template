import type {
  SiteDocument,
  SiteFooterStandardSection,
} from "@/site-schema/generated/types";
import { resolveLinkTarget } from "@/site-schema/runtime/resolve-link";
import { resolveMedia } from "@/site-schema/runtime/resolve-media";
import SiteFooterView, { type SiteFooterProps } from "./view";

type FooterGroup = SiteFooterStandardSection["content"]["groups"][number];

const resolveLinks = (group: FooterGroup, site: SiteDocument) => ({
  heading: group.heading,
  side: group.side,
  lines: group.lines ?? [],
  links: (group.links ?? []).map((link) => ({
    label: link.label,
    href: resolveLinkTarget(link.target, site),
  })),
});

export const toProps = (
  section: SiteFooterStandardSection,
  site: SiteDocument,
): SiteFooterProps => ({
  id: section.id,
  wordmark: section.content.wordmark,
  groups: section.content.groups.map((group) => resolveLinks(group, site)),
  legal: {
    copyright: section.content.legal.copyright,
    links: section.content.legal.links.map((link) => ({
      label: link.label,
      href: resolveLinkTarget(link.target, site),
    })),
  },
  attribution: section.content.attribution
    ? {
        label: section.content.attribution.label,
        href: resolveLinkTarget(section.content.attribution.target, site),
        mark: section.content.attribution.mark
          ? resolveMedia(section.content.attribution.mark)
          : undefined,
      }
    : undefined,
});

export default {
  id: "site-footer.standard",
  type: "site-footer",
  variant: "standard",
  toProps,
  render: (section: SiteFooterStandardSection, site: SiteDocument) => (
    <SiteFooterView {...toProps(section, site)} />
  ),
} as const;
