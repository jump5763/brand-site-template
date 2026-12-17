"use client";

import { useState } from "react";
import { Phone } from "lucide-react";
import { ActionLink, TextLink } from "@/components/shared/action-link";
import { Section } from "@/components/shared/section";
import { GoogleMap } from "@/components/ui/google-map";
import type { ResolvedAction } from "@/site-schema/runtime/resolve-link";
import { cn } from "@/lib/utils";

export type PreviewBranch = {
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

export type PreviewProps = {
  id: string;
  title: string;
  intro: string;
  mapTitlePrefix: string;
  allLocations: ResolvedAction;
  branches: PreviewBranch[];
};

export default function PreviewView({
  id,
  title,
  intro,
  mapTitlePrefix,
  allLocations,
  branches,
}: PreviewProps) {
  const headingId = `${id}-heading`;
  const [activeId, setActiveId] = useState(branches[0]?.id ?? "");
  const active = branches.find((branch) => branch.id === activeId) ?? branches[0];

  if (!active) return null;

  return (
    <Section id={id} aria-labelledby={headingId}>
      <div className="grid-site gap-y-10">
        <div className="col-span-4 tablet:col-span-8 desktop:col-span-4">
          <h2 id={headingId} className="t-section-title max-w-[12ch] text-primary">
            {title}
          </h2>
          <p className="mt-4 max-w-[40ch] font-body text-[18px] leading-[1.6] text-foreground">
            {intro}
          </p>
          <div role="group" aria-label="Choose a room" className="mt-7 flex flex-col gap-2">
            {branches.map((branch) => {
              const selected = branch.id === active.id;
              return (
                <button
                  key={branch.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setActiveId(branch.id)}
                  className={cn(
                    "flex min-h-[52px] w-full items-center rounded-full border px-5 text-left transition-colors duration-200",
                    selected
                      ? "border-primary bg-secondary"
                      : "border-primary/30 hover:border-primary/70",
                  )}
                >
                  <span className="flex flex-col py-1">
                    <span
                      className={cn(
                        "font-body text-[16px] leading-[1.6] font-medium",
                        selected ? "text-primary" : "text-foreground",
                      )}
                    >
                      {branch.name}
                    </span>
                    <span className="font-body text-[14px] leading-[1.5] text-primary">{branch.city}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div aria-live="polite" className="mt-8">
            <h3 className="t-card-title text-primary">{active.name}</h3>
            <address className="mt-2 not-italic font-body text-[16px] leading-[1.6] text-foreground">
              {active.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <a
              href={active.phoneHref}
              className="mt-1 inline-flex min-h-[44px] items-center gap-2 font-body text-[16px] leading-[1.6] font-medium text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
            >
              <Phone aria-hidden="true" className="size-4" strokeWidth={1.5} />
              {active.phone}
            </a>
            <p className="t-eyebrow mt-5 text-primary">Hours</p>
            <dl className="mt-2 space-y-1.5">
              {active.hours.map((entry) => (
                <div
                  key={entry.label}
                  className="flex items-baseline justify-between gap-6 border-b border-primary/15 pb-1.5 last:border-b-0"
                >
                  <dt className="font-body text-[14px] leading-[1.5] text-foreground">{entry.label}</dt>
                  <dd className="font-body text-[14px] leading-[1.5] font-medium text-foreground">{entry.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-6">
              <ActionLink href={active.directionsHref} label="Get Directions" variant="outline" />
            </div>
            <TextLink
              href={`${allLocations.href}?branch=${encodeURIComponent(active.id)}`}
              label={allLocations.label}
              className="mt-2"
            />
          </div>
        </div>

        <div className="col-span-4 tablet:col-span-8 desktop:col-span-8 desktop:col-start-5">
          <div className="h-[280px] w-full overflow-hidden bg-muted tablet:h-[420px] desktop:h-[520px]">
            <GoogleMap
              mode="place"
              query={active.mapQuery}
              zoom={15}
              title={`${mapTitlePrefix} ${active.name}, ${active.city}`}
            />
          </div>
        </div>
      </div>
    </Section>
  );
}
