import type { LocationsDirectorySection } from "@/site-schema/generated/types";
import { resolveMedia } from "@/site-schema/runtime/resolve-media";
import LocationsDirectoryView, { type LocationsDirectoryProps } from "./view";

export const toProps = (section: LocationsDirectorySection): LocationsDirectoryProps => ({
  id: section.id,
  title: section.content.title,
  description: section.content.description,
  labels: section.content.labels,
  branches: section.content.branches.map((branch) => ({
    id: branch.id,
    name: branch.name,
    addressLines: branch.addressLines,
    phone: branch.phone,
    hours: branch.hours,
    mapQuery: branch.mapQuery,
    directionsHref: branch.directionsHref,
    orderHref: branch.orderHref,
    orderLabel: branch.orderLabel,
    photo: branch.photo ? resolveMedia(branch.photo) : undefined,
  })),
});

export default {
  id: "locations.directory",
  type: "locations",
  variant: "directory",
  toProps,
  render: (section: LocationsDirectorySection) => (
    <LocationsDirectoryView {...toProps(section)} />
  ),
} as const;
