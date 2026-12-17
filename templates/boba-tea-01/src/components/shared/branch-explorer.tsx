"use client";

import { useRef, useState } from "react";
import { Clock, Navigation, Phone } from "lucide-react";
import { GoogleMap } from "@/components/ui/google-map";
import { Image, type BoundImageMedia } from "@/components/ui/Image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  useCarousel,
} from "@/components/ui/carousel";
import { CapsuleLink, TextLink } from "@/components/shared/capsule-link";
import { iconControl, iconControlTone } from "@/components/shared/icon-control";
import { cn } from "@/lib/utils";

export type BranchHours = {
  days: string;
  time: string;
};

export type BranchRecord = {
  id: string;
  name: string;
  addressLines: string[];
  phone: string;
  hours: BranchHours[];
  mapQuery: string;
  directionsHref: string;
  orderHref: string;
  orderLabel?: string;
  photo?: BoundImageMedia;
};

export type BranchExplorerLabels = {
  carouselLabel: string;
  mapLabel: string;
  previousLabel: string;
  nextLabel: string;
  hoursLabel: string;
  directionsLabel: string;
  orderLabel: string;
};

export type BranchExplorerProps = {
  branches: BranchRecord[];
  labels: BranchExplorerLabels;
  allLocations?: { label: string; href: string };
  className?: string;
};

function telHref(phone: string) {
  return `tel:${phone.replace(/[^+\d]/g, "")}`;
}

/* The arrows only exist when the rail actually holds more cards than fit. */
function RailControls({ labels }: { labels: BranchExplorerLabels }) {
  const { canScrollPrev, canScrollNext } = useCarousel();

  if (!canScrollPrev && !canScrollNext) return null;

  return (
    <div className="flex shrink-0 gap-2">
      <CarouselPrevious
        aria-label={labels.previousLabel}
        className={cn(iconControl, iconControlTone.light, "size-11 shadow-none")}
      />
      <CarouselNext
        aria-label={labels.nextLabel}
        className={cn(iconControl, iconControlTone.light, "size-11 shadow-none")}
      />
    </div>
  );
}

export function BranchExplorer({
  branches,
  labels,
  allLocations,
  className,
}: BranchExplorerProps) {
  const [selectedId, setSelectedId] = useState(branches[0]?.id ?? "");
  const mapRef = useRef<HTMLDivElement>(null);
  const selected = branches.find((branch) => branch.id === selectedId) ?? branches[0];

  if (!selected) return null;

  /* A card is the locator: choosing one drops the map on that shop and brings
     the map panel back into view so the change is visible from the rail. */
  const showOnMap = (branchId: string) => {
    setSelectedId(branchId);
    mapRef.current?.scrollIntoView({ block: "center" });
  };

  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <div
        ref={mapRef}
        className="overflow-hidden rounded-panel-lg border border-primary/15 bg-card"
      >
        <div className="h-[300px] w-full tablet:h-[420px] desktop:h-[480px]">
          <GoogleMap
            key={selected.id}
            mode="place"
            query={selected.mapQuery}
            zoom={15}
            title={`${labels.mapLabel}: ${selected.name}`}
            className="size-full"
          />
        </div>
      </div>

      <Carousel aria-label={labels.carouselLabel} opts={{ align: "start" }}>
        <CarouselContent className="-ml-4">
          {branches.map((branch) => {
            const isSelected = branch.id === selected.id;
            return (
              <CarouselItem
                key={branch.id}
                className="basis-full pl-4 tablet:basis-1/2 desktop:basis-1/3"
              >
                <article
                  className={cn(
                    "relative flex h-full flex-col overflow-hidden rounded-panel border bg-card transition-colors duration-200",
                    isSelected
                      ? "border-primary/60"
                      : "border-primary/15 hover:border-primary/35",
                  )}
                >
                  {/* The whole card is the locator. The control sits behind the
                      card content so headings stay real headings; the content
                      layer passes clicks through except on its own links. */}
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    aria-label={`${labels.mapLabel}: ${branch.name}`}
                    onClick={() => showOnMap(branch.id)}
                    className="absolute inset-0 z-0 rounded-panel focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                  />

                  <div className="pointer-events-none relative z-10 flex flex-1 flex-col">
                    {branch.photo ? (
                      <Image
                        media={branch.photo}
                        loading="lazy"
                        className="aspect-[4/3] w-full object-cover"
                      />
                    ) : null}

                    <div className="flex flex-1 flex-col gap-5 p-6">
                      <div>
                        <h3 className="t-h5">{branch.name}</h3>
                        <address className="mt-1 t-body-sm not-italic text-muted-foreground">
                          {branch.addressLines.join(", ")}
                        </address>
                      </div>

                      <div className="flex gap-3 t-body-sm">
                        <Clock
                          aria-hidden="true"
                          strokeWidth={1.5}
                          className="mt-0.5 size-5 shrink-0 text-primary"
                        />
                        <div>
                          <p className="font-medium">{labels.hoursLabel}</p>
                          <dl className="mt-1 flex flex-col gap-0.5 text-foreground/80">
                            {branch.hours.map((entry) => (
                              <div
                                key={`${entry.days}-${entry.time}`}
                                className="flex flex-wrap gap-x-2"
                              >
                                <dt className="min-w-[96px]">{entry.days}</dt>
                                <dd>{entry.time}</dd>
                              </div>
                            ))}
                          </dl>
                        </div>
                      </div>

                      <a
                        href={telHref(branch.phone)}
                        className="pointer-events-auto inline-flex min-h-11 items-center gap-3 t-body-sm underline decoration-[1.5px] underline-offset-4 transition-opacity hover:opacity-70"
                      >
                        <Phone
                          aria-hidden="true"
                          strokeWidth={1.5}
                          className="size-5 shrink-0 text-primary"
                        />
                        {branch.phone}
                      </a>

                      <div className="pointer-events-auto mt-auto flex flex-wrap items-center gap-4">
                        <CapsuleLink href={branch.orderHref}>
                          {branch.orderLabel ?? labels.orderLabel}
                        </CapsuleLink>
                        <TextLink href={branch.directionsHref} className="t-body-sm">
                          <Navigation aria-hidden="true" strokeWidth={1.5} className="size-4" />
                          {labels.directionsLabel}
                        </TextLink>
                      </div>
                    </div>
                  </div>
                </article>
              </CarouselItem>
            );
          })}
        </CarouselContent>

        <div
          className={cn(
            "mt-8 flex items-center gap-4",
            allLocations ? "justify-between" : "justify-end",
          )}
        >
          {allLocations ? (
            <TextLink href={allLocations.href}>{allLocations.label}</TextLink>
          ) : null}
          <RailControls labels={labels} />
        </div>
      </Carousel>
    </div>
  );
}
