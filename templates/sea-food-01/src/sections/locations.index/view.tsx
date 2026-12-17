import { Phone } from "lucide-react";
import { ActionLink } from "@/components/shared/action-link";
import { Section } from "@/components/shared/section";
import { SectionTabBar } from "@/components/shared/section-tab-nav";
import { SiteContainer } from "@/components/shared/site-container";
import { GoogleMap } from "@/components/ui/google-map";
import { Image } from "@/components/ui/Image";
import type { ResolvedMedia } from "@/site-schema/runtime/resolve-media";
import { BranchDeepLink } from "./branch-deep-link";

export type LocationBranch = {
  id: string;
  name: string;
  city: string;
  addressLines: string[];
  phone: string;
  phoneHref: string;
  hours: { label: string; value: string }[];
  directionsHref: string;
  mapQuery: string;
  photo: ResolvedMedia;
  accessibility: string;
  parking: string;
  orderHref: string;
};

export type LocationsProps = {
  id: string;
  title: string;
  intro: string;
  navLabel: string;
  mapTitlePrefix: string;
  branches: LocationBranch[];
};

export default function LocationsView({
  id,
  title,
  intro,
  navLabel,
  mapTitlePrefix,
  branches,
}: LocationsProps) {
  const headingId = `${id}-heading`;

  return (
    <Section
      id={id}
      aria-labelledby={headingId}
      spacing="none"
      container="none"
      className="page-bottom"
    >
      <BranchDeepLink ids={branches.map((branch) => branch.id)} />

      <SiteContainer className="page-top pb-10 tablet:pb-12">
        <div className="reading-measure mx-auto text-center">
          <h1 id={headingId} className="t-page-title text-primary">
            {title}
          </h1>
          <p className="mx-auto mt-5 max-w-[52ch] font-body text-[18px] leading-[1.6] text-foreground">
            {intro}
          </p>
        </div>
      </SiteContainer>

      <SectionTabBar
        items={branches.map(({ id: branchId, name }) => ({ id: branchId, name }))}
        label={navLabel}
      />

      <SiteContainer>
        {/* Every room pads its own top edge, so a tab jump leaves room for its heading. */}
        {branches.map((branch, index) => {
          const roomHeadingId = `${branch.id}-heading`;

          return (
            <article
              key={branch.id}
              id={branch.id}
              aria-labelledby={roomHeadingId}
              className={
                index === 0
                  ? "section-anchor pt-12 tablet:pt-16"
                  : "section-anchor mt-12 border-t border-primary/25 pt-10 tablet:mt-16 tablet:pt-12"
              }
            >
              <div className="grid-site">
                <div className="col-span-4 tablet:col-span-8 desktop:col-span-7">
                  <p className="t-eyebrow text-primary">{branch.city}</p>
                  <h2 id={roomHeadingId} className="t-subsection-title mt-2 text-primary">
                    {branch.name}
                  </h2>
                </div>
              </div>

              <div className="mt-6 grid-site gap-y-8 desktop:mt-8 desktop:items-stretch">
                <div className="col-span-4 tablet:col-span-8 desktop:col-span-7 desktop:col-start-6 desktop:row-start-1">
                  <div className="aspect-[4/3] overflow-hidden bg-muted tablet:aspect-[16/9] desktop:aspect-auto desktop:h-full desktop:min-h-[380px]">
                    <Image
                      media={branch.photo}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>

                <div className="col-span-4 tablet:col-span-8 desktop:col-span-4 desktop:col-start-1 desktop:row-start-1">
                  <address className="not-italic font-body text-[16px] leading-[1.6] text-foreground">
                    {branch.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>

                  <a
                    href={branch.phoneHref}
                    className="mt-2 inline-flex min-h-[44px] items-center gap-2 font-body text-[16px] leading-[1.6] font-medium text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
                  >
                    <Phone aria-hidden="true" className="size-4" strokeWidth={1.5} />
                    {branch.phone}
                  </a>

                  <p className="t-eyebrow mt-6 text-primary">Hours</p>
                  <dl className="mt-2 space-y-1.5">
                    {branch.hours.map((entry) => (
                      <div
                        key={entry.label}
                        className="flex items-baseline justify-between gap-6 border-b border-primary/15 pb-1.5 last:border-b-0"
                      >
                        <dt className="font-body text-[14px] leading-[1.5] text-foreground">{entry.label}</dt>
                        <dd className="font-body text-[14px] leading-[1.5] font-semibold text-foreground">
                          {entry.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <dl className="mt-6 space-y-4">
                    <div>
                      <dt className="t-eyebrow text-primary">Accessibility</dt>
                      <dd className="mt-1 max-w-[46ch] font-body text-[14px] leading-[1.5] text-foreground">
                        {branch.accessibility}
                      </dd>
                    </div>
                    <div>
                      <dt className="t-eyebrow text-primary">Parking</dt>
                      <dd className="mt-1 max-w-[46ch] font-body text-[14px] leading-[1.5] text-foreground">
                        {branch.parking}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2">
                    <ActionLink
                      href={branch.directionsHref}
                      label="Get Directions"
                      variant="outline"
                    />
                    <ActionLink href={branch.orderHref} label="Order from this room" />
                  </div>
                </div>
              </div>

              <div className="mt-8 h-[260px] w-full overflow-hidden bg-muted tablet:mt-10 tablet:h-[340px] desktop:h-[400px]">
                <GoogleMap
                  mode="place"
                  query={branch.mapQuery}
                  zoom={15}
                  title={`${mapTitlePrefix} ${branch.name}, ${branch.city}`}
                  className="size-full"
                />
              </div>
            </article>
          );
        })}
      </SiteContainer>
    </Section>
  );
}
