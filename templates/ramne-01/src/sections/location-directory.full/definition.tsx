import type { LocationDirectoryFullSection } from "@/site-schema/generated/types";
import type { ExplorerLocation } from "@/components/shared/location-explorer";
import LocationDirectoryView, { type LocationDirectoryProps } from "./view";

type LocationRecord = LocationDirectoryFullSection["content"]["locations"][number];

const toLocation = (location: LocationRecord): ExplorerLocation => ({
  id: location.id,
  number: location.number,
  name: location.name,
  neighborhood: location.neighborhood,
  flagship: location.flagship,
  addressLines: location.addressLines,
  hoursSummary: location.hoursSummary,
  hoursByDay: location.hoursByDay,
  phone: location.phone,
  directionsHref: location.directionsUrl,
  mapQuery: location.mapQuery,
});

export const toProps = (
  section: LocationDirectoryFullSection,
): LocationDirectoryProps => ({
  id: section.id,
  title: section.content.title,
  intro: section.content.intro,
  regionLabel: section.content.regionLabel,
  map: section.content.map,
  locations: section.content.locations.map(toLocation),
});

export default {
  id: "location-directory.full",
  type: "location-directory",
  variant: "full",
  toProps,
  render: (section: LocationDirectoryFullSection) => (
    <LocationDirectoryView {...toProps(section)} />
  ),
} as const;
