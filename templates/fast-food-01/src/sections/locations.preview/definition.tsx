import type { LocationsPreviewSection, SiteDocument } from "@/site-schema/generated/types";
import { resolveAction } from "@/site-schema/runtime/resolve-link";
import { getBranches } from "@/site-schema/runtime/shared-content";
import LocationsPreviewView, { type LocationsPreviewProps } from "./view";

export const toProps = (
  section: LocationsPreviewSection,
  site: SiteDocument,
): LocationsPreviewProps => ({
  id: section.id,
  title: section.content.title,
  intro: section.content.intro,
  action: resolveAction(section.content.action, site),
  branches: getBranches(site).map((branch) => ({
    slug: branch.slug,
    name: branch.name,
    neighborhood: branch.neighborhood,
    address: branch.address,
    phoneDisplay: branch.phoneDisplay,
    phoneHref: branch.phoneHref,
    hours: branch.hours,
    mapQuery: branch.mapQuery,
    directionsHref: branch.directionsHref,
    orderHref: branch.orderHref,
  })),
});

export default {
  id: "locations.preview",
  type: "locations",
  variant: "preview",
  toProps,
  render: (section: LocationsPreviewSection, site: SiteDocument) => (
    <LocationsPreviewView {...toProps(section, site)} />
  ),
} as const;
