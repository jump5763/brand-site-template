import type { FooterWordmarkSection, SiteDocument } from "@/site-schema/generated/types";
import { resolveAction } from "@/site-schema/runtime/resolve-link";
import FooterWordmarkView, { type FooterWordmarkProps } from "./view";

export const toProps = (
  section: FooterWordmarkSection,
  site: SiteDocument,
): FooterWordmarkProps => ({
  id: section.id,
  brandName: section.content.brandName,
  description: section.content.description,
  columns: section.content.columns.map((column) => ({
    title: column.title,
    links: column.links.map((link) => resolveAction(link, site)),
  })),
  visit: section.content.visit,
  social: section.content.social.map((link) => resolveAction(link, site)),
  copyright: section.content.copyright,
  meta: section.content.meta.map((link) => ({
    ...resolveAction(link, site),
    newTab: link.newTab ?? false,
  })),
});

export default {
  id: "footer.wordmark",
  type: "footer",
  variant: "wordmark",
  toProps,
  render: (section: FooterWordmarkSection, site: SiteDocument) => (
    <FooterWordmarkView {...toProps(section, site)} />
  ),
} as const;
