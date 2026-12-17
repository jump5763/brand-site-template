"use client";

import { useEffect, useRef } from "react";

import { Image } from "@/components/ui/Image";
import type { BoundImageMedia } from "@/components/ui/Image";
import { cn } from "@/lib/utils";

// The image layer is 12% taller than its frame at both ends, so the frame can
// travel up to 12% of its own height without ever exposing an edge.
const TRAVEL = 0.12;

type ParallaxImageProps = {
  media: BoundImageMedia;
  className?: string;
};

export default function ParallaxImage({ media, className }: ParallaxImageProps) {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const layerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const frame = frameRef.current;
    const layer = layerRef.current;
    if (!frame || !layer) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let queued = false;

    const paint = () => {
      queued = false;

      if (reducedMotion.matches) {
        layer.style.transform = "";
        return;
      }

      const rect = frame.getBoundingClientRect();
      const viewport = window.innerHeight || 1;
      const centre = rect.top + rect.height / 2;
      const halfSpan = (viewport + rect.height) / 2;
      // +1 while the frame waits below the viewport, -1 once it has left above.
      const progress = Math.max(-1, Math.min(1, (viewport / 2 - centre) / halfSpan));
      const travel = rect.height * TRAVEL;

      // Shift against the page movement so the photograph drifts slower than
      // the copy beside it, keeping the extra headroom hidden by the frame.
      layer.style.transform = `translate3d(0, ${(-progress * travel).toFixed(2)}px, 0)`;
    };

    const schedule = () => {
      if (queued) return;
      queued = true;
      window.requestAnimationFrame(paint);
    };

    paint();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reducedMotion.addEventListener("change", schedule);

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reducedMotion.removeEventListener("change", schedule);
    };
  }, []);

  return (
    <div ref={frameRef} className={cn("relative overflow-hidden bg-primary", className)}>
      <div
        ref={layerRef}
        className="absolute inset-x-0 -top-[12%] h-[124%] will-change-transform"
      >
        <Image media={media} className="h-full w-full object-cover" />
      </div>
    </div>
  );
}
