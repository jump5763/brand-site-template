import type {
  LocationPreviewSplitSection,
  SiteDocument,
} from "@/site-schema/generated/types";
import type { ExplorerLocation } from "@/components/shared/location-explorer";
import { resolveAction } from "@/site-schema/runtime/resolve-link";
import LocationPreviewView, { type LocationPreviewProps } from "./view";

type LocationRecord = LocationPreviewSplitSection["content"]["locations"][number];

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
  section: LocationPreviewSplitSection,
  site: SiteDocument,
): LocationPreviewProps => ({
  id: section.id,
  title: section.content.title,
  intro: section.content.intro,
  action: resolveAction(section.content.action, site),
  initialLocationId: section.content.initialLocationId,
  map: section.content.map,
  locations: section.content.locations.map(toLocation),
});

export default {
  id: "location-preview.split",
  type: "location-preview",
  variant: "split",
  toProps,
  render: (section: LocationPreviewSplitSection, site: SiteDocument) => (
    <LocationPreviewView {...toProps(section, site)} />
  ),
} as const;
