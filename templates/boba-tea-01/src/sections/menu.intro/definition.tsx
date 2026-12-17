import type { MenuIntroSection, SiteDocument } from "@/site-schema/generated/types";
import { resolveAction } from "@/site-schema/runtime/resolve-link";
import { resolveMedia } from "@/site-schema/runtime/resolve-media";
import MenuIntroView, { type MenuIntroProps } from "./view";

export const toProps = (section: MenuIntroSection, site: SiteDocument): MenuIntroProps => ({
  id: section.id,
  title: section.content.title,
  description: section.content.description,
  media: resolveMedia(section.content.media),
  action: resolveAction(section.content.action, site),
});

export default {
  id: "menu.intro",
  type: "menu",
  variant: "intro",
  toProps,
  render: (section: MenuIntroSection, site: SiteDocument) => (
    <MenuIntroView {...toProps(section, site)} />
  ),
} as const;
