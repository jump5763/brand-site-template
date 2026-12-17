import type { LocationsPickerSection, SiteDocument } from "@/site-schema/generated/types";
import { resolveAction } from "@/site-schema/runtime/resolve-link";
import { findBranches } from "@/site-schema/runtime/site-catalog";
import PickerView, { type PickerBranch } from "./view";

export default {
  id: "locations.picker",
  type: "locations",
  variant: "picker",
  render: (section: LocationsPickerSection, site: SiteDocument) => {
    const branches: PickerBranch[] = findBranches(site, section.content.branchIds).map(
      (branch) => ({
        id: branch.id,
        name: branch.name,
        city: branch.city,
        addressLines: branch.addressLines,
        phone: branch.phone,
        phoneHref: branch.phoneHref,
        hours: branch.hours,
        directionsHref: branch.directionsHref,
        mapQuery: branch.mapQuery,
      }),
    );

    return (
      <PickerView
        id={section.id}
        title={section.content.title}
        intro={section.content.intro}
        mapTitlePrefix={section.content.mapTitlePrefix}
        allLocations={resolveAction(section.content.allLocations, site)}
        branches={branches}
      />
    );
  },
} as const;
