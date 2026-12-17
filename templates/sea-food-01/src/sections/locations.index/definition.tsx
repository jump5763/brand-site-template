import type { LocationsIndexSection } from "@/site-schema/generated/types";
import { resolveMedia } from "@/site-schema/runtime/resolve-media";
import LocationsView, { type LocationBranch, type LocationsProps } from "./view";

export const toProps = (section: LocationsIndexSection): LocationsProps => {
  const branches: LocationBranch[] = section.content.branches.map((branch) => ({
    id: branch.id,
    name: branch.name,
    city: branch.city,
    addressLines: branch.addressLines,
    phone: branch.phone,
    phoneHref: branch.phoneHref,
    hours: branch.hours,
    directionsHref: branch.directionsHref,
    mapQuery: branch.mapQuery,
    photo: resolveMedia(branch.photo),
    accessibility: branch.accessibility,
    parking: branch.parking,
    orderHref: branch.orderHref,
  }));

  return {
    id: section.id,
    title: section.content.title,
    intro: section.content.intro,
    navLabel: section.content.navLabel,
    mapTitlePrefix: section.content.mapTitlePrefix,
    branches,
  };
};

export default {
  id: "locations.index",
  type: "locations",
  variant: "index",
  toProps,
  render: (section: LocationsIndexSection) => <LocationsView {...toProps(section)} />,
} as const;
