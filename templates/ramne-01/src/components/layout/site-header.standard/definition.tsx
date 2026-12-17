import type {
  SiteDocument,
  SiteHeaderStandardSection,
} from "@/site-schema/generated/types";
import { resolveLinkTarget } from "@/site-schema/runtime/resolve-link";
import SiteHeaderView, { type SiteHeaderProps } from "./view";

export const toProps = (
  section: SiteHeaderStandardSection,
  site: SiteDocument,
): SiteHeaderProps => ({
  id: section.id,
  wordmark: section.content.wordmark,
  links: section.content.links.map((link) => ({
    label: link.label,
    href: resolveLinkTarget(link.target, site),
  })),
  utility: {
    label: section.content.utility.label,
    href: resolveLinkTarget(section.content.utility.target, site),
  },
});

export default {
  id: "site-header.standard",
  type: "site-header",
  variant: "standard",
  toProps,
  render: (section: SiteHeaderStandardSection, site: SiteDocument) => (
    <SiteHeaderView {...toProps(section, site)} />
  ),
} as const;
