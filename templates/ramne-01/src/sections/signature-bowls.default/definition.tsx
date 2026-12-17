import type {
  SignatureBowlsDefaultSection,
  SiteDocument,
} from "@/site-schema/generated/types";
import { resolveMedia } from "@/site-schema/runtime/resolve-media";
import { resolveAction } from "@/site-schema/runtime/resolve-link";
import SignatureBowlsView, { type SignatureBowlsProps } from "./view";

export const toProps = (
  section: SignatureBowlsDefaultSection,
  site: SiteDocument,
): SignatureBowlsProps => ({
  id: section.id,
  title: section.content.title,
  intro: section.content.intro,
  action: resolveAction(section.content.action, site),
  items: section.content.items.map((item) => ({
    number: item.number,
    name: item.name,
    description: item.description,
    price: item.price,
    media: resolveMedia(item.image),
    href: item.action ? resolveAction(item.action, site).href : undefined,
  })),
});

export default {
  id: "signature-bowls.default",
  type: "signature-bowls",
  variant: "default",
  toProps,
  render: (section: SignatureBowlsDefaultSection, site: SiteDocument) => (
    <SignatureBowlsView {...toProps(section, site)} />
  ),
} as const;
