import type { LocationsIntroSection } from "@/site-schema/generated/types";
import { resolveMedia } from "@/site-schema/runtime/resolve-media";
import LocationsIntroView, { type LocationsIntroProps } from "./view";

export const toProps = (section: LocationsIntroSection): LocationsIntroProps => ({
  id: section.id,
  title: section.content.title,
  intro: section.content.intro,
  media: resolveMedia(section.content.media),
});

export default {
  id: "locations.intro",
  type: "locations",
  variant: "intro",
  toProps,
  render: (section: LocationsIntroSection) => <LocationsIntroView {...toProps(section)} />,
} as const;
