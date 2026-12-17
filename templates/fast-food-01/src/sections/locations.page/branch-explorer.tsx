"use client";

import { useEffect, useSyncExternalStore } from "react";

import { GoogleMap } from "@/components/ui/google-map";
import { Image } from "@/components/ui/Image";
import type { BoundImageMedia } from "@/components/ui/Image";
import { cn } from "@/lib/utils";

export type DirectoryBranchHours = { day: string; time: string };

export type DirectoryBranchDetail = { label: string; value: string };

export type DirectoryBranch = {
  slug: string;
  name: string;
  neighborhood: string;
  summary?: string;
  address: string[];
  phoneDisplay: string;
  phoneHref: string;
  hours: DirectoryBranchHours[];
  mapQuery: string;
  directionsHref: string;
  orderHref?: string;
  storefront: BoundImageMedia;
  details: DirectoryBranchDetail[];
};

const SELECTOR_LABEL = "Choose a branch";
const BRANCH_QUERY_EVENT = "branch-explorer:query-change";

// The selected branch lives in the URL so a share link reopens the same one.
// Treating the address bar as an external store keeps it the single source of
// truth without copying it into state from an effect.
function readRequestedBranch() {
  return new URLSearchParams(window.location.search).get("branch") ?? "";
}

function subscribeToRequestedBranch(onStoreChange: () => void) {
  window.addEventListener("popstate", onStoreChange);
  window.addEventListener(BRANCH_QUERY_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("popstate", onStoreChange);
    window.removeEventListener(BRANCH_QUERY_EVENT, onStoreChange);
  };
}

function getServerRequestedBranch() {
  return "";
}

function writeBranchQuery(slug: string) {
  window.history.replaceState(
    null,
    "",
    `${window.location.pathname}?branch=${encodeURIComponent(slug)}`,
  );
  window.dispatchEvent(new Event(BRANCH_QUERY_EVENT));
}

export default function BranchExplorer({ branches }: { branches: DirectoryBranch[] }) {
  const requestedSlug = useSyncExternalStore(
    subscribeToRequestedBranch,
    readRequestedBranch,
    getServerRequestedBranch,
  );

  const branch = branches.find((entry) => entry.slug === requestedSlug) ?? branches[0];

  // Keep the address bar pointing at a real branch, so refresh and shared
  // links never land on a slug that does not exist.
  useEffect(() => {
    if (!branch || requestedSlug === branch.slug) return;
    writeBranchQuery(branch.slug);
  }, [branch, requestedSlug]);

  if (!branch) return null;

  const selectBranch = (slug: string) => {
    writeBranchQuery(slug);
  };

  return (
    <div>
      <div
        role="group"
        aria-label={SELECTOR_LABEL}
        className="mx-[calc(var(--site-gutter-x)*-1)] flex gap-[8px] overflow-x-auto px-[var(--site-gutter-x)] py-[4px] tablet:mx-0 tablet:flex-wrap tablet:overflow-visible tablet:px-0"
      >
        {branches.map((entry) => {
          const selected = entry.slug === branch.slug;
          return (
            <button
              key={entry.slug}
              type="button"
              aria-pressed={selected}
              onClick={() => selectBranch(entry.slug)}
              className={cn(
                "inline-flex min-h-[44px] shrink-0 items-center rounded-full border px-[16px] type-body font-medium transition-colors duration-200",
                selected
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-primary hover:bg-background",
              )}
            >
              {entry.neighborhood}
            </button>
          );
        })}
      </div>

      <div className="mt-[16px] grid-site items-stretch gap-y-[16px] desktop:mt-[24px]">
        <div className="relative col-span-4 tablet:col-span-4 desktop:col-span-4">
          <div className="h-[200px] w-full overflow-hidden rounded-[16px] border border-border bg-card tablet:absolute tablet:inset-0 tablet:h-auto">
            <Image media={branch.storefront} className="size-full object-cover" />
          </div>
        </div>

        <div className="col-span-4 tablet:col-span-4 desktop:col-span-4">
          <div className="flex h-full flex-col rounded-[16px] border border-border bg-card p-[16px] text-card-foreground desktop:p-[24px]">
            <h2 className="type-h4 text-primary">{branch.name}</h2>

            <address className="type-small mt-[8px] not-italic text-muted-foreground">
              {branch.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
              <a
                href={branch.phoneHref}
                className="inline-flex min-h-[44px] items-center text-primary underline decoration-1 underline-offset-4 transition-colors duration-200 hover:decoration-2"
              >
                {branch.phoneDisplay}
              </a>
            </address>

            <h3 className="type-h6 mt-[8px] text-primary">Opening hours</h3>
            <dl className="mt-[4px] flex flex-col">
              {branch.hours.map((row) => (
                <div key={row.day} className="flex items-baseline justify-between gap-[12px]">
                  <dt className="type-small shrink-0 text-muted-foreground">{row.day}</dt>
                  <dd className="type-small text-right font-medium text-primary">{row.time}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="relative col-span-4 tablet:col-span-8 desktop:col-span-4">
          <div className="h-[200px] w-full overflow-hidden rounded-[16px] border border-border bg-card tablet:h-[240px] desktop:absolute desktop:inset-0 desktop:h-auto">
            <GoogleMap
              mode="place"
              query={branch.mapQuery}
              zoom={15}
              title={`Map showing ${branch.name}, ${branch.neighborhood}`}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
