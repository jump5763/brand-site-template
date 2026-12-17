import type { HeroMarqueeGallerySection } from "@/site-schema/generated/types";
import { resolveMedia } from "@/site-schema/runtime/resolve-media";
import HeroMarqueeView, { type HeroMarqueeProps } from "./view";

export const toProps = (
  section: HeroMarqueeGallerySection,
): HeroMarqueeProps => ({
  id: section.id,
  eyebrow: section.content.eyebrow,
  intro: section.content.intro,
  items: section.content.items.map((item) => ({
    media: resolveMedia(item.media),
    size: item.size,
  })),
});

export default {
  id: "hero-marquee.gallery",
  type: "hero-marquee",
  variant: "gallery",
  toProps,
  render: (section: HeroMarqueeGallerySection) => (
    <HeroMarqueeView {...toProps(section)} />
  ),
} as const;
