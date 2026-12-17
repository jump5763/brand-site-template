import type { LocationsPageSection } from "@/site-schema/generated/types";
import { resolveMedia } from "@/site-schema/runtime/resolve-media";
import LocationsPageView, { type LocationsPageProps } from "./view";

export const toProps = (section: LocationsPageSection): LocationsPageProps => ({
  id: section.id,
  title: section.content.title,
  intro: section.content.intro,
  note: section.content.note,
  branches: section.content.branches.map((branch) => ({
    slug: branch.slug,
    name: branch.name,
    neighborhood: branch.neighborhood,
    summary: branch.summary,
    address: branch.address,
    phoneDisplay: branch.phoneDisplay,
    phoneHref: branch.phoneHref,
    hours: branch.hours,
    mapQuery: branch.mapQuery,
    directionsHref: branch.directionsHref,
    orderHref: branch.orderHref,
    storefront: resolveMedia(branch.storefront),
    details: branch.details,
  })),
});

export default {
  id: "locations.page",
  type: "locations",
  variant: "page",
  toProps,
  render: (section: LocationsPageSection) => <LocationsPageView {...toProps(section)} />,
} as const;
