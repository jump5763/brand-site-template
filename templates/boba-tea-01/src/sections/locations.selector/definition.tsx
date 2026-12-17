import type { LocationsSelectorSection, SiteDocument } from "@/site-schema/generated/types";
import { resolveLinkTarget } from "@/site-schema/runtime/resolve-link";
import LocationsSelectorView, { type LocationsSelectorProps } from "./view";

export const toProps = (
  section: LocationsSelectorSection,
  site: SiteDocument,
): LocationsSelectorProps => ({
  id: section.id,
  title: section.content.title,
  description: section.content.description,
  labels: section.content.labels,
  allLocations: {
    label: section.content.allLocations.label,
    href: resolveLinkTarget(section.content.allLocations.target, site),
  },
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
  })),
});

export default {
  id: "locations.selector",
  type: "locations",
  variant: "selector",
  toProps,
  render: (section: LocationsSelectorSection, site: SiteDocument) => (
    <LocationsSelectorView {...toProps(section, site)} />
  ),
} as const;
