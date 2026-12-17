import { ArrowLink } from "@/components/shared/arrow-link";
import { MediaFrame } from "@/components/shared/media-frame";
import { Section } from "@/components/shared/section";
import { Body } from "@/components/ui/typography/Body";
import type { BoundImageMedia } from "@/components/ui/Image";
import { cn } from "@/lib/utils";

export type HeroSplitProps = {
  id: string;
  headline: string[];
  panelSide: "left" | "right";
  fullScreen: boolean;
  image: BoundImageMedia;
  poster?: { media: BoundImageMedia; caption?: string; mark?: string };
  cornerLabels: string[];
  panel?: { body: string; action: { label: string; href: string } };
  overlay?: { intro: string; action: { label: string; href: string } };
};

export default function HeroSplitView({
  id,
  headline,
  panelSide,
  fullScreen,
  image,
  poster,
  cornerLabels,
  panel,
  overlay,
}: HeroSplitProps) {
  const headingId = `${id}-heading`;
  // The panel is always the narrower desktop column, whichever side it sits on;
  // the image keeps the larger share. A single utility keeps the ratio exact.
  const splitColumns =
    panelSide === "right"
      ? "desktop:grid-cols-[60%_40%]"
      : "desktop:grid-cols-[40%_60%]";

  // Both columns carry the same minimum height, so the grid row fills the
  // viewport minus the sticky header and the two panels stay flush. Only on
  // desktop: on stacked mobile widths each column is one screen tall instead.
  const columnHeight = fullScreen
    ? "desktop:min-h-[calc(100dvh-var(--site-header-h))]"
    : "desktop:min-h-[660px]";

  // The headline, poster, and copy form one block that fills the panel and
  // centres itself vertically in it; the corner labels stay at the bottom.
  const contentAlign = fullScreen
    ? "justify-center"
    : poster
      ? "justify-start"
      : "desktop:justify-center";

  return (
    <Section
      id={id}
      aria-labelledby={headingId}
      spacing="none"
      container="none"
      className="bg-background"
    >
      {/* The panel is always the narrower desktop column, whichever side it
          sits on; the image keeps the larger share. */}
      <div className={cn("grid", splitColumns)}>
        <div
          className={cn(
            "relative flex flex-col bg-primary px-6 pb-8 pt-10 text-primary-foreground tablet:px-10 tablet:pt-14 desktop:px-12 desktop:pb-9 desktop:pt-16",
            columnHeight,
            panelSide === "right" && "desktop:order-2",
          )}
        >
          <div className="flex flex-1 flex-col items-center text-center">
            <div
              className={cn(
                "flex w-full min-h-0 flex-1 flex-col items-center motion-safe:animate-hero-panel",
                contentAlign,
              )}
            >
              <h1
                id={headingId}
                className="font-heading text-[clamp(3rem,calc(2rem_+_2.6vw),6rem)] uppercase leading-[1.1] tracking-[-0.015em]"
              >
                {headline.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </h1>

              {poster ? (
                <figure className="mt-8 w-[58%] max-w-[268px] bg-background p-4 text-foreground desktop:mt-10">
                  <MediaFrame
                    media={poster.media}
                    eager
                    className="aspect-[4/5] w-full"
                  />
                  <figcaption className="px-0.5 pb-0.5 pt-3 text-center">
                    {poster.caption ? (
                      <p className="t-caption text-foreground/70">
                        {poster.caption}
                      </p>
                    ) : null}
                    {poster.mark ? (
                      <p className="mt-1.5 t-caption text-primary">
                        {poster.mark}
                      </p>
                    ) : null}
                  </figcaption>
                </figure>
              ) : null}

              {panel ? (
                <div className="mt-8 flex max-w-[34ch] flex-col items-center desktop:mt-10">
                  <Body
                    as="p"
                    size="md"
                    className="text-primary-foreground/85"
                  >
                    {panel.body}
                  </Body>
                  <ArrowLink href={panel.action.href} tone="paper" className="mt-7">
                    {panel.action.label}
                  </ArrowLink>
                </div>
              ) : null}
            </div>

            {cornerLabels.length > 0 ? (
              <div className="mt-8 flex w-full items-end justify-between t-eyebrow text-primary-foreground">
                {cornerLabels.map((label) => (
                  <span key={label}>{label}</span>
                ))}
              </div>
            ) : null}
          </div>
        </div>

        <div
          className={cn(
            "relative min-h-[380px] overflow-hidden bg-foreground tablet:min-h-[480px]",
            columnHeight,
            panelSide === "right" && "desktop:order-1",
          )}
        >
          <MediaFrame
            media={image}
            eager
            className="absolute inset-0 size-full bg-foreground"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/15"
          />
          {overlay ? (
            <div className="absolute inset-0 flex flex-col justify-end p-6 tablet:p-9 desktop:p-11">
              <div className="flex flex-col gap-6 desktop:flex-row desktop:items-end desktop:justify-between desktop:gap-12">
                <p className="max-w-[44ch] t-body-lg text-background/85 motion-safe:animate-hero-reveal">
                  {overlay.intro}
                </p>
                <ArrowLink
                  href={overlay.action.href}
                  tone="paper"
                  className="shrink-0 motion-safe:animate-hero-reveal [animation-delay:60ms]"
                >
                  {overlay.action.label}
                </ArrowLink>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </Section>
  );
}
