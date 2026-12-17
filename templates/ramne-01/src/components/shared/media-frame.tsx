"use client";

import { useCallback, useState } from "react";

import { Image, type BoundImageMedia } from "@/components/ui/Image";
import { cn } from "@/lib/utils";

export type MediaFrameProps = {
  media: BoundImageMedia;
  /**
   * Sizing and placement for the frame: the aspect ratio, height, or absolute
   * inset that reserves the final image box before the file arrives.
   */
  className?: string;
  /** Extra classes for the image itself, such as a crop position. */
  imageClassName?: string;
  /** Above-the-fold images pass `eager` and appear as soon as they can. */
  eager?: boolean;
  /** Enables the 1.02x hover zoom from the nearest `.media-hover` element. */
  zoom?: boolean;
};

/**
 * The site's single photographic surface: the frame reserves its final size,
 * the neutral placeholder shows through until the file is ready, and a lazily
 * loaded image fades in over 180ms. The image element is always in the DOM, so
 * the layout and the content around it never depend on the animation.
 */
export function MediaFrame({
  media,
  className,
  imageClassName,
  eager = false,
  zoom = false,
}: MediaFrameProps) {
  const [loaded, setLoaded] = useState(eager);
  // A cached file can finish before hydration, so check the element itself.
  const measure = useCallback((node: HTMLImageElement | null) => {
    if (node?.complete) setLoaded(true);
  }, []);

  return (
    <div
      className={cn(
        "relative overflow-hidden bg-secondary",
        zoom && "media-hover",
        className,
      )}
    >
      <Image
        media={media}
        ref={measure}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className={cn(
          "media-frame-img size-full object-cover",
          zoom && "media-zoom",
          !loaded && "opacity-0",
          imageClassName,
        )}
      />
    </div>
  );
}
