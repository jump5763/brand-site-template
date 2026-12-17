import type { LocationsPreviewSection, SiteDocument } from "@/site-schema/generated/types";
import { resolveAction } from "@/site-schema/runtime/resolve-link";
import { findBranches } from "@/site-schema/runtime/site-catalog";
import PreviewView, { type PreviewProps } from "./view";

export const toProps = (section: LocationsPreviewSection, site: SiteDocument): PreviewProps => ({
  id: section.id,
  title: section.content.title,
  intro: section.content.intro,
  mapTitlePrefix: section.content.mapTitlePrefix,
  allLocations: resolveAction(section.content.allLocations, site),
  branches: findBranches(site, section.content.branchIds).map((branch) => ({
    id: branch.id,
    name: branch.name,
    city: branch.city,
    addressLines: branch.addressLines,
    phone: branch.phone,
    phoneHref: branch.phoneHref,
    hours: branch.hours,
    directionsHref: branch.directionsHref,
    mapQuery: branch.mapQuery,
  })),
});

export default {
  id: "locations.preview",
  type: "locations",
  variant: "preview",
  toProps,
  render: (section: LocationsPreviewSection, site: SiteDocument) => (
    <PreviewView {...toProps(section, site)} />
  ),
} as const;
