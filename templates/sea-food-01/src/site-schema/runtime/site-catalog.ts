import type { SiteDocument, SitePageSection } from "../generated/types";

export type MenuBoardSection = Extract<SitePageSection, { type: "menu"; variant: "board" }>;
export type MenuCategory = MenuBoardSection["content"]["categories"][number];
export type MenuItem = MenuCategory["items"][number];

export type FaqIndexSection = Extract<SitePageSection, { type: "faq"; variant: "index" }>;
export type FaqGroup = FaqIndexSection["content"]["groups"][number];
export type FaqItem = FaqGroup["items"][number];

export type LocationsIndexSection = Extract<
  SitePageSection,
  { type: "locations"; variant: "index" }
>;
export type Branch = LocationsIndexSection["content"]["branches"][number];

function pageSections(site: SiteDocument) {
  return site.pages.flatMap((page) => page.sections);
}

/**
 * Cross-page lookups keep repeatable content authoritative in one section:
 * the menu board, the FAQ index, and the locations index.
 */
export function findMenuBoard(site: SiteDocument): MenuBoardSection | undefined {
  return pageSections(site).find(
    (section): section is MenuBoardSection =>
      section.type === "menu" && section.variant === "board",
  );
}

export function findMenuEntry(
  site: SiteDocument,
  slug: string,
): { category: MenuCategory; item: MenuItem } | undefined {
  const board = findMenuBoard(site);
  if (!board) return undefined;
  for (const category of board.content.categories) {
    const item = category.items.find((candidate) => candidate.slug === slug);
    if (item) return { category, item };
  }
  return undefined;
}

export function findMenuEntries(
  site: SiteDocument,
  slugs: readonly string[],
): { category: MenuCategory; item: MenuItem }[] {
  return slugs.flatMap((slug) => {
    const entry = findMenuEntry(site, slug);
    return entry ? [entry] : [];
  });
}

/** Resolve a dish's own Page path from the composed dish-detail Page, never from a hardcoded route. */
export function findDishPagePath(site: SiteDocument, slug: string): string | undefined {
  for (const page of site.pages) {
    for (const section of page.sections) {
      if (section.type !== "dish" || section.variant !== "detail") continue;
      if (section.content.slug === slug) return page.path;
    }
  }
  return undefined;
}

export function findFaqIndex(site: SiteDocument): FaqIndexSection | undefined {
  return pageSections(site).find(
    (section): section is FaqIndexSection =>
      section.type === "faq" && section.variant === "index",
  );
}

export function findFaqItems(
  site: SiteDocument,
  ids: readonly string[],
): { group: FaqGroup; item: FaqItem }[] {
  const index = findFaqIndex(site);
  if (!index) return [];
  return ids.flatMap((id) => {
    for (const group of index.content.groups) {
      const item = group.items.find((candidate) => candidate.id === id);
      if (item) return [{ group, item }];
    }
    return [];
  });
}

export function findLocationsIndex(site: SiteDocument): LocationsIndexSection | undefined {
  return pageSections(site).find(
    (section): section is LocationsIndexSection =>
      section.type === "locations" && section.variant === "index",
  );
}

export function findBranches(site: SiteDocument, ids: readonly string[]): Branch[] {
  const index = findLocationsIndex(site);
  if (!index) return [];
  return ids.flatMap((id) => {
    const branch = index.content.branches.find((candidate) => candidate.id === id);
    return branch ? [branch] : [];
  });
}
