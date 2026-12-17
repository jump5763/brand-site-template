import { Image, type BoundImageMedia } from "@/components/ui/Image";
import { CapsuleLink } from "@/components/shared/capsule-link";
import { cn } from "@/lib/utils";

/** Reference card width every measurement below is drawn from. */
const REFERENCE_WIDTH = 388;

/**
 * Converts a measurement taken from the 388px reference card into one that
 * scales with the card's own width. `container-type: inline-size` on the card
 * makes `cqw` resolve against the card, so the whole composition shrinks or
 * grows proportionally instead of reflowing into a different construction.
 */
function scale(px: number) {
  return `${((px / REFERENCE_WIDTH) * 100).toFixed(3)}cqw`;
}

export type ItemCardProps = {
  name: string;
  description: string;
  price: string;
  image: BoundImageMedia;
  href: string;
  actionLabel: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
};

/**
 * Menu item card built from three stacked modules — image frame, information
 * panel, action capsule. The modules share their edges but each keeps its own
 * corner radius, so the section background survives the curved junctions and
 * forms the notches that define the silhouette.
 */
export function ItemCard({
  name,
  description,
  price,
  image,
  href,
  actionLabel,
  priority = false,
  sizes,
  className,
}: ItemCardProps) {
  return (
    <article
      className={cn("flex h-full flex-col", className)}
      style={{ containerType: "inline-size" }}
    >
      <div className="bg-card" style={{ borderRadius: scale(40), padding: scale(8) }}>
        <div
          className="aspect-square overflow-hidden bg-muted"
          style={{ borderRadius: scale(32) }}
        >
          <Image
            media={image}
            sizes={sizes}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : "auto"}
            className="size-full object-cover"
          />
        </div>
      </div>

      <div
        className="flex-1 bg-card text-card-foreground"
        style={{
          borderRadius: scale(40),
          paddingInline: scale(23),
          paddingTop: scale(18),
          paddingBottom: scale(22),
        }}
      >
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="t-h6 leading-snug text-balance">
            {name}
          </h3>
          <p className="t-body shrink-0 font-medium tabular-nums">
            {price}
          </p>
        </div>
        <p
          className="t-body line-clamp-2 text-card-foreground/80"
          style={{ marginTop: scale(8) }}
        >
          {description}
        </p>
      </div>

      <CapsuleLink
        href={href}
        className="w-full focus-visible:outline-background"
      >
        {actionLabel}
      </CapsuleLink>
    </article>
  );
}
