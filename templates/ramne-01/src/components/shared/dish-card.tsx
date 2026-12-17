import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { MediaFrame } from "@/components/shared/media-frame";
import type { BoundImageMedia } from "@/components/ui/Image";
import { cn } from "@/lib/utils";

export type DishCardProps = {
  /** Two-digit item number, shown in the label strip above the photo. */
  number?: string;
  name: string;
  description: string;
  price: string;
  media: BoundImageMedia;
  /**
   * "strip" carries a numbered label band above the photo (home signature row);
   * "stack" puts the name first below the photo (menu grid).
   */
  layout?: "strip" | "stack";
  /** Turns the whole card into a link to the dish detail page. */
  href?: string;
  className?: string;
};

/** One dish record, shared by the home signature row and the menu grid. */
export function DishCard({
  number,
  name,
  description,
  price,
  media,
  layout = "stack",
  href,
  className,
}: DishCardProps) {
  const content = (
    <>
      {layout === "strip" ? (
        <div className="flex items-baseline gap-2">
          {number ? (
            <span className="t-eyebrow text-primary">
              {number}
            </span>
          ) : null}
          <p className="t-card-title underline-offset-4 group-hover/card:underline">
            {name}
          </p>
        </div>
      ) : null}

      <MediaFrame
        media={media}
        zoom={Boolean(href)}
        className="mt-2 aspect-square w-full"
      />

      {layout === "strip" ? null : (
        <p className="t-card-title mt-4 underline-offset-4 group-hover/card:underline">
          {name}
        </p>
      )}

      <p
        className={cn(
          "t-card-desc text-foreground/65",
          layout === "strip" ? "mt-3" : "mt-2",
        )}
      >
        {description}
      </p>

      <div className="mt-auto flex items-end justify-between gap-3 pt-3">
        <p className="t-eyebrow text-foreground">
          {price}
        </p>
        {href ? (
          <span
            aria-hidden="true"
            className="inline-flex items-center gap-1 t-eyebrow leading-none text-soft transition-colors group-hover/card:text-primary"
          >
            Details
            <ArrowRight strokeWidth={1.75} className="size-3 shrink-0" />
          </span>
        ) : null}
      </div>
    </>
  );

  if (!href) {
    return (
      <article className={cn("flex h-full flex-col", className)}>{content}</article>
    );
  }

  return (
    <article className={cn("flex h-full flex-col", className)}>
      <Link
        href={href}
        aria-label={`${name}: view details`}
        className="group/card flex h-full flex-col focus-visible:outline focus-visible:outline-2 focus-visible:[outline-offset:4px] focus-visible:outline-primary"
      >
        {content}
      </Link>
    </article>
  );
}
