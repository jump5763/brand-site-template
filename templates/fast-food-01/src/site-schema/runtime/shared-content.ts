import type {
  FaqPageSection,
  LocationsPageSection,
  MenuCatalogSection,
  SiteDocument,
} from "../generated/types";

type AnySection = {
  id: string;
  type: string;
  variant: string;
  content: unknown;
};

type AnyPage = {
  id: string;
  path: string;
  sections: readonly AnySection[];
};

function pages(site: SiteDocument): readonly AnyPage[] {
  return site.pages as readonly AnyPage[];
}

/**
 * Read the section that owns a shared dataset. The owning capability is located
 * by type + variant so renaming a page id does not break shared content.
 */
function findSection(
  site: SiteDocument,
  type: string,
  variant: string,
): { page: AnyPage; section: AnySection } {
  for (const page of pages(site)) {
    const section = page.sections.find(
      (candidate) => candidate.type === type && candidate.variant === variant,
    );
    if (section) return { page, section };
  }
  throw new Error(`SHARED_CONTENT_MISSING: ${type}.${variant}`);
}

export type MenuCategory = MenuCatalogSection["content"]["categories"][number];
export type MenuItem = MenuCategory["items"][number];
export type MenuLocation = { category: MenuCategory; item: MenuItem };

export type MenuCatalog = {
  path: string;
  content: MenuCatalogSection["content"];
};

/** The menu catalog is the single source of truth for every dish and price. */
export function getMenuCatalog(site: SiteDocument): MenuCatalog {
  const { page, section } = findSection(site, "menu", "catalog");
  return {
    path: page.path,
    content: section.content as MenuCatalogSection["content"],
  };
}

export function findMenuItem(site: SiteDocument, slug: string): MenuLocation | undefined {
  for (const category of getMenuCatalog(site).content.categories) {
    const item = category.items.find((entry) => entry.slug === slug);
    if (item) return { category, item };
  }
  return undefined;
}

export type Branch = LocationsPageSection["content"]["branches"][number];

/** Branch details are owned by the Locations page and reused by previews. */
export function getBranches(site: SiteDocument): Branch[] {
  const { section } = findSection(site, "locations", "page");
  return (section.content as LocationsPageSection["content"]).branches;
}

export type FaqGroup = FaqPageSection["content"]["groups"][number];

/** Approved FAQ answers are owned by the FAQ page and reused by previews. */
export function getFaqGroups(site: SiteDocument): FaqGroup[] {
  const { section } = findSection(site, "faq", "page");
  return (section.content as FaqPageSection["content"]).groups;
}
