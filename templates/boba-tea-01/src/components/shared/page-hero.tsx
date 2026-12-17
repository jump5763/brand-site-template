import type { ReactNode } from "react";
import type { BoundImageMedia } from "@/components/ui/Image";
import { MediaFrame } from "@/components/shared/media-frame";
import { SiteContainer } from "@/components/shared/site-container";
import { cn } from "@/lib/utils";

export type PageHeroProps = {
  /** Id put on the h1 so the section can point aria-labelledby at it. */
  titleId?: string;
  title: ReactNode;
  /** Visual size class for the h1. Item pages step it down from H1 to H2. */
  titleClassName?: string;
  description?: string;
  /** Price or badge row placed under the title, used by item pages. */
  meta?: ReactNode;
  /** Primary capsule action. */
  action?: ReactNode;
  /** Row above the title, used for a back link. */
  leading?: ReactNode;
  /** Extra copy inside the text column, used for the story brand line. */
  children?: ReactNode;
  /** Omitted on document pages whose opening is copy only. */
  media?: BoundImageMedia;
  /**
   * Desktop column order. Pages keep the photograph on the right by default and
   * put it on the left with "start"; mobile always stacks copy above the image
   * so the reading order stays the same.
   */
  mediaSide?: "start" | "end";
  /**
   * Copy column alignment. Interior pages centre their opening copy; item pages
   * set "start" so the headline, price, description, and back link all line up
   * with the photograph beside them.
   */
  copyAlign?: "center" | "start";
  /**
   * Copy column vertical alignment beside the photograph. Pages whose copy
   * grows taller than the square keep "start" so the headline sits flush with
   * the top of the image instead of floating in the middle.
   */
  copyVerticalAlign?: "center" | "start";
};

/**
 * The one hero layout every interior page shares: a first screen split evenly
 * between centred copy and one square photograph, either side of the column.
 * The square keeps the same height on every page because the column width and
 * the `--hero-media-max` cap are shared. A document page passes no media and
 * gets the same copy column full width. The home page keeps its own full-bleed
 * hero.
 */
export function PageHero({
  titleId,
  title,
  titleClassName,
  description,
  meta,
  action,
  leading,
  children,
  media,
  mediaSide = "end",
  copyAlign = "center",
  copyVerticalAlign = "center",
}: PageHeroProps) {
  const alignCopy = copyAlign === "start";
  const copy = (
    <>
      {leading}
      <h1 id={titleId} className={cn("text-foreground", titleClassName ?? "t-h1")}>
        {title}
      </h1>
      {description ? (
        <p className="reading-measure t-lead mt-6 text-foreground/80">{description}</p>
      ) : null}
      {meta ? (
        <div
          className={cn(
            "mt-6 flex flex-wrap items-center gap-4",
            alignCopy ? "justify-start" : "justify-center",
          )}
        >
          {meta}
        </div>
      ) : null}
      {action ? <div className="mt-8">{action}</div> : null}
      {children}
    </>
  );

  /* Document pages open on copy alone, so the text column keeps its centring but
     takes the full grid width instead of waiting for a photograph beside it. */
  if (!media) {
    return (
      <SiteContainer>
        <div
          className={cn(
            "flex w-full flex-col",
            alignCopy ? "items-start text-left" : "items-center justify-center text-center",
          )}
        >
          {copy}
        </div>
      </SiteContainer>
    );
  }

  return (
    <SiteContainer>
      <div
        className={cn(
          "grid w-full gap-10 desktop:grid-cols-2 desktop:gap-12",
          copyVerticalAlign === "start" ? "desktop:items-start" : "desktop:items-center",
        )}
      >
        <div
          className={cn(
            "flex w-full flex-col",
            alignCopy ? "items-start text-left" : "items-center justify-center text-center",
            mediaSide === "start" && "desktop:order-2",
          )}
        >
          {copy}
        </div>

        <MediaFrame
          media={media}
          priority
          className={cn(
            "mx-auto aspect-square w-full max-w-[var(--hero-media-max)]",
            mediaSide === "start" && "desktop:order-1",
          )}
          sizes="(min-width: 1280px) 46vw, 92vw"
        />
      </div>
    </SiteContainer>
  );
}
