import type { HeroPosterSection, SiteDocument } from "@/site-schema/generated/types";
import { resolveAction } from "@/site-schema/runtime/resolve-link";
import { resolveMedia } from "@/site-schema/runtime/resolve-media";
import HeroPosterView from "./view";

export default {
  id: "hero.poster",
  type: "hero",
  variant: "poster",
  render: (section: HeroPosterSection, site: SiteDocument) => (
    <HeroPosterView
      id={section.id}
      headline={section.content.headline}
      brandName={section.content.brandName}
      brandTagline={section.content.brandTagline}
      description={section.content.description}
      action={resolveAction(section.content.action, site)}
      image={resolveMedia(section.content.image)}
      mark={resolveMedia(section.content.mark)}
    />
  ),
} as const;
