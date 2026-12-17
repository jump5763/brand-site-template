import { Image, type BoundImageMedia } from "@/components/ui/Image";
import { cn } from "@/lib/utils";

export type MediaFrameProps = {
  media: BoundImageMedia;
  className?: string;
  frameClassName?: string;
  imageClassName?: string;
  /** Decorative tilt for small supporting photographs. */
  tilt?: "none" | "left" | "right";
  priority?: boolean;
  sizes?: string;
};

export function MediaFrame({
  media,
  className,
  frameClassName,
  imageClassName,
  tilt = "none",
  priority = false,
  sizes,
}: MediaFrameProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-panel-lg border-[6px] border-card bg-muted tablet:border-[10px]",
        tilt === "left" && "tilt-left",
        tilt === "right" && "tilt-right",
        frameClassName,
        className,
      )}
    >
      <Image
        media={media}
        sizes={sizes}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        className={cn("size-full object-cover", imageClassName)}
      />
    </div>
  );
}
