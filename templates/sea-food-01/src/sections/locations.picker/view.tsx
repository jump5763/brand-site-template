"use client";

import { useState } from "react";
import { Phone } from "lucide-react";
import { ActionLink, TextLink } from "@/components/shared/action-link";
import { Section } from "@/components/shared/section";
import { GoogleMap } from "@/components/ui/google-map";
import { cn } from "@/lib/utils";
import type { ResolvedAction } from "@/site-schema/runtime/resolve-link";

export type PickerBranch = {
  id: string;
  name: string;
  city: string;
  addressLines: string[];
  phone: string;
  phoneHref: string;
  hours: { label: string; value: string }[];
  directionsHref: string;
  mapQuery: string;
};

export type PickerProps = {
  id: string;
  title: string;
  intro: string;
  mapTitlePrefix: string;
  allLocations: ResolvedAction;
  branches: PickerBranch[];
};

export default function PickerView({
  id,
  title,
  intro,
  mapTitlePrefix,
  allLocations,
  branches,
}: PickerProps) {
  const headingId = `${id}-heading`;
  const [activeId, setActiveId] = useState(branches[0]?.id ?? "");
  const active = branches.find((branch) => branch.id === activeId) ?? branches[0];

  if (!active) return null;

  return (
    <Section
      id={id}
      aria-labelledby={headingId}
      spacing="spacious"
      container="none"
      /* Opaque white surface that continues the page flow after the parallax
         photograph of the story section above. */
      className="relative bg-background"
    >
      <div className="container-site">
        <div className="mx-auto max-w-[620px] text-center">
          <h2 id={headingId} className="t-section-title text-primary">
            {title}
          </h2>
          <p className="mx-auto mt-4 max-w-[48ch] font-body text-[18px] leading-[1.6] text-foreground">
            {intro}
          </p>
        </div>

        <div
          role="group"
          aria-label="Choose a room"
          className="mt-8 flex justify-center tablet:mt-10"
        >
          {/* Scroll stays inside the control so the page itself never overflows horizontally. */}
          <div className="-mx-1 max-w-full overflow-x-auto px-1 py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div className="mx-auto flex w-max items-center gap-1 rounded-full border border-border bg-secondary p-1">
              {branches.map((branch) => {
                const selected = branch.id === active.id;
                return (
                  <button
                    key={branch.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setActiveId(branch.id)}
                    className={cn(
                      "inline-flex min-h-[44px] shrink-0 items-center justify-center whitespace-nowrap rounded-full px-4 font-body text-[16px] leading-[1.6] font-medium transition-colors duration-200 tablet:px-5",
                      selected ? "bg-primary text-primary-foreground" : "text-foreground hover:text-primary",
                    )}
                  >
                    {branch.name}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* One bordered module: the card and the map are flush, separated by a single 1px rule. */}
        <div className="mt-10 overflow-hidden border border-border bg-background tablet:mt-12">
          <div className="grid desktop:grid-cols-2">
            <div className="p-6 text-foreground tablet:p-8 desktop:p-10">
              <div aria-live="polite">
                <p className="t-eyebrow text-primary">Selected room</p>
                <h3 className="t-card-title mt-2 text-foreground">{active.name}</h3>
                <address className="mt-2 not-italic font-body text-[16px] leading-[1.6] text-foreground">
                  {active.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
                <a
                  href={active.phoneHref}
                  className="mt-2 inline-flex min-h-[44px] items-center gap-2 font-body text-[16px] leading-[1.6] font-medium text-primary underline decoration-primary/40 underline-offset-4 transition-colors hover:decoration-primary"
                >
                  <Phone aria-hidden="true" className="size-4" strokeWidth={1.5} />
                  {active.phone}
                </a>

                <p className="t-eyebrow mt-4 text-primary">Hours</p>
                <dl className="mt-2 max-w-[420px] space-y-1.5">
                  {active.hours.map((entry) => (
                    <div
                      key={entry.label}
                      className="flex items-baseline justify-between gap-6 border-b border-primary/15 pb-1.5 last:border-b-0"
                    >
                      <dt className="font-body text-[14px] leading-[1.5] text-foreground">{entry.label}</dt>
                      <dd className="font-body text-[14px] leading-[1.5] font-medium text-foreground">
                        {entry.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
                  <ActionLink href={active.directionsHref} label="Get directions" variant="outline" />
                  <TextLink
                    href={`${allLocations.href}?branch=${encodeURIComponent(active.id)}`}
                    label={allLocations.label}
                  />
                </div>
              </div>
            </div>

            <div className="relative min-h-[300px] border-t border-border bg-secondary tablet:min-h-[420px] desktop:min-h-[440px] desktop:border-t-0 desktop:border-l">
              <GoogleMap
                mode="place"
                query={active.mapQuery}
                zoom={15}
                title={`${mapTitlePrefix} ${active.name}, ${active.city}`}
                className="absolute inset-0"
              />
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
