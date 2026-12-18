import type { HeroFloatingGallerySection } from "@/site-schema/generated/types";
import { resolveMedia } from "@/site-schema/runtime/resolve-media";
import FloatingGalleryHeroView, { type FloatingGalleryHeroProps } from "./view";

export const toProps = (section: HeroFloatingGallerySection): FloatingGalleryHeroProps => ({
  id: section.id,
  wordmark: section.content.wordmark,
  status: section.content.status,
  headline: {
    leadLines: section.content.headline.leadLines,
    accent: section.content.headline.accent,
  },
  cards: section.content.cards.map((card) => ({
    id: card.id,
    ratio: card.ratio,
    media: resolveMedia(card.media),
  })),
});

export default {
  id: "hero.floating-gallery",
  type: "hero",
  variant: "floating-gallery",
  toProps,
  render: (section: HeroFloatingGallerySection) => (
    <FloatingGalleryHeroView {...toProps(section)} />
  ),
} as const;
