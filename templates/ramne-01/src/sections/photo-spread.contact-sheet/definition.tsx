import type { PhotoSpreadContactSheetSection } from "@/site-schema/generated/types";
import { resolveMedia } from "@/site-schema/runtime/resolve-media";
import PhotoSpreadView, { type PhotoSpreadProps } from "./view";

export const toProps = (
  section: PhotoSpreadContactSheetSection,
): PhotoSpreadProps => ({
  id: section.id,
  title: section.content.title,
  intro: section.content.intro,
  items: section.content.items.map((item) => ({
    number: item.number,
    media: resolveMedia(item.media),
    caption: item.caption,
    size: item.size,
  })),
});

export default {
  id: "photo-spread.contact-sheet",
  type: "photo-spread",
  variant: "contact-sheet",
  toProps,
  render: (section: PhotoSpreadContactSheetSection) => (
    <PhotoSpreadView {...toProps(section)} />
  ),
} as const;
