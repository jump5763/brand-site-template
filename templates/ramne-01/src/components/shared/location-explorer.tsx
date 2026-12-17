"use client";

import { useEffect, useState } from "react";

import { ArrowLink } from "@/components/shared/arrow-link";
import { GoogleMap } from "@/components/ui/google-map";
import { cn } from "@/lib/utils";

export type ExplorerHours = { day: string; hours: string };

export type ExplorerLocation = {
  id: string;
  number: string;
  name: string;
  neighborhood: string;
  flagship?: boolean;
  addressLines: string[];
  hoursSummary: string;
  hoursByDay: ExplorerHours[];
  phone: string;
  directionsHref: string;
  mapQuery: string;
};

export type ExplorerMap = {
  label: string;
  title: string;
  allLocationsQuery: string;
  allLocationsSummary: string;
};

export type LocationExplorerProps = {
  idPrefix: string;
  locations: ExplorerLocation[];
  map: ExplorerMap;
  /** "preview" shows a concise hours summary; "full" lists every trading day. */
  detail: "preview" | "full";
  initialLocationId?: string;
};

type MapStatus = "loading" | "ready" | "unavailable";

const MAP_LOAD_TIMEOUT_MS = 9000;

const telHref = (phone: string) => `tel:+1${phone.replace(/\D/g, "")}`;

/**
 * Numbered location directory paired with one Google Maps frame.
 * The list and the map share a single selection; the map falls back to a
 * readable address panel when the embed cannot load.
 */
export function LocationExplorer({
  idPrefix,
  locations,
  map,
  detail,
  initialLocationId,
}: LocationExplorerProps) {
  const initialSelection =
    locations.find((location) => location.id === initialLocationId)?.id ?? null;
  const [selectedId, setSelectedId] = useState<string | null>(initialSelection);
  const selected = locations.find((location) => location.id === selectedId) ?? null;
  const mapTarget = selected ?? locations[0];
  const mapKey = selected?.id ?? "all-locations";

  // Results are stored per map target, so a new selection is "loading" by
  // derivation rather than by resetting state inside an effect.
  const [mapResult, setMapResult] = useState<{
    key: string;
    status: "ready" | "unavailable";
  } | null>(null);
  const mapStatus: MapStatus =
    mapResult?.key === mapKey ? mapResult.status : "loading";

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setMapResult((current) =>
        current?.key === mapKey
          ? current
          : { key: mapKey, status: "unavailable" },
      );
    }, MAP_LOAD_TIMEOUT_MS);
    return () => window.clearTimeout(timeout);
  }, [mapKey]);

  const mapFrameId = `${idPrefix}-map`;

  return (
    <div className="grid gap-8 desktop:h-full desktop:min-h-0 desktop:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] desktop:items-stretch desktop:gap-x-6">
      <div className="desktop:flex desktop:min-h-0 desktop:flex-col">
        <ul className="border-t border-border desktop:min-h-0 desktop:flex-1 desktop:overflow-y-auto desktop:overscroll-y-auto desktop:pr-2 desktop:[scrollbar-width:thin]">
          {locations.map((location) => {
            const isSelected = location.id === selectedId;
            return (
              <li
                key={location.id}
                className={cn(
                  "group relative border-b border-border transition-colors",
                  isSelected && "bg-primary/[0.05]",
                )}
              >
                <div
                  className={cn(
                    "grid grid-cols-[30px_minmax(0,1fr)] gap-x-3 border-l-2 border-transparent py-5 pl-3 pr-3 transition-colors tablet:grid-cols-[44px_minmax(0,1fr)] tablet:gap-x-4 tablet:pl-4 tablet:pr-4",
                    isSelected && "border-primary",
                  )}
                >
                  <span
                    className={cn(
                      "t-eyebrow",
                      isSelected ? "text-primary" : "text-soft",
                    )}
                  >
                    {location.number}
                  </span>

                  <div>
                    <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <span className="t-card-title underline-offset-4 group-hover:underline">
                        {location.name}
                      </span>
                      <span className="t-caption text-muted-foreground">
                        {location.neighborhood}
                      </span>
                      {location.flagship ? (
                        <span className="t-eyebrow text-soft">
                          Flagship
                        </span>
                      ) : null}
                      {isSelected ? (
                        <span className="t-eyebrow text-primary">
                          Selected
                        </span>
                      ) : null}
                    </p>

                    <div className="t-card-desc mt-2 space-y-1 text-foreground/65">
                      {location.addressLines.map((line) => (
                        <p key={line}>{line}</p>
                      ))}

                      {detail === "full" ? (
                        <dl className="mt-3 grid grid-cols-[78px_minmax(0,1fr)] gap-x-3 gap-y-1">
                          {location.hoursByDay.map((entry) => (
                            <div key={entry.day} className="contents">
                              <dt className="text-soft">{entry.day}</dt>
                              <dd className="text-foreground/80">{entry.hours}</dd>
                            </div>
                          ))}
                        </dl>
                      ) : (
                        <p className="pt-1">{location.hoursSummary}</p>
                      )}

                      <p className="pt-1">
                        <a
                          href={telHref(location.phone)}
                          className="relative z-10 inline-flex text-foreground/80 underline decoration-transparent underline-offset-4 transition-colors hover:decoration-current focus-visible:outline focus-visible:outline-2 focus-visible:[outline-offset:2px] focus-visible:outline-primary"
                        >
                          {location.phone}
                        </a>
                      </p>
                    </div>

                    <div className="relative z-10 mt-3 inline-flex">
                      <ArrowLink href={location.directionsHref}>
                        Get directions
                      </ArrowLink>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setSelectedId((current) =>
                      current === location.id ? null : location.id,
                    )
                  }
                  aria-controls={mapFrameId}
                  aria-current={isSelected ? "true" : undefined}
                  className="absolute inset-0 z-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:[outline-offset:-2px] focus-visible:outline-primary"
                >
                  <span className="sr-only">
                    {isSelected
                      ? `Show all locations instead of ${location.name} on the map`
                      : `Show ${location.name}, ${location.neighborhood}, on the map`}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div
        id={mapFrameId}
        role="group"
        aria-label={map.label}
        className="border border-border bg-secondary desktop:h-full desktop:min-h-0 desktop:overflow-hidden"
      >
        <div className="relative h-[360px] bg-secondary tablet:h-[420px] desktop:h-full">
          {mapStatus === "unavailable" ? (
            <div className="flex h-full flex-col justify-between gap-6 p-6 tablet:p-8">
              <div>
                <p className="t-eyebrow text-primary">
                  Map unavailable
                </p>
                <p className="mt-3 t-h5">
                  {mapTarget.name}
                </p>
                <div className="mt-3 space-y-1 t-body-sm text-foreground/70">
                  {mapTarget.addressLines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                  <p>
                    <a
                      href={telHref(mapTarget.phone)}
                      className="underline decoration-transparent underline-offset-4 transition-colors hover:decoration-current focus-visible:outline focus-visible:outline-2 focus-visible:[outline-offset:2px] focus-visible:outline-primary"
                    >
                      {mapTarget.phone}
                    </a>
                  </p>
                </div>
              </div>
              <div>
                <p className="max-w-[46ch] t-caption text-muted-foreground">
                  The embedded map could not load in this browser. Addresses, opening
                  hours, phone numbers, and directions in the directory remain available.
                </p>
                <ArrowLink href={mapTarget.directionsHref} className="mt-4">
                  Open in Google Maps
                </ArrowLink>
              </div>
            </div>
          ) : (
            <GoogleMap
              key={mapKey}
              mode={selected ? "place" : "search"}
              query={selected ? selected.mapQuery : map.allLocationsQuery}
              zoom={selected ? 16 : 12}
              title={map.title}
              frameLoading="eager"
              onFrameLoad={() => setMapResult({ key: mapKey, status: "ready" })}
              className="absolute inset-0"
            />
          )}
        </div>
      </div>
    </div>
  );
}
