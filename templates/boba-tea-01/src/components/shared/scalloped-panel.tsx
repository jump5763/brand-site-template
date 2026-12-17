import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type ScallopTone = "wine" | "cream" | "ivory" | "sky";

const toneClasses: Record<ScallopTone, string> = {
  wine: "bg-primary text-primary-foreground",
  cream: "bg-muted text-foreground",
  ivory: "bg-background text-foreground",
  sky: "bg-secondary text-secondary-foreground",
};

const toneColors: Record<ScallopTone, string> = {
  wine: "var(--primary)",
  cream: "var(--muted)",
  ivory: "var(--background)",
  sky: "var(--secondary)",
};

const LOBE_WIDTH = 56;
const LOBE_HEIGHT = 28;

/* Each lobe is one tile, and the tile is repeated with `round` instead of
   `repeat-x`. `round` rescales the tile so a whole number of lobes spans the
   band, which means the first and last lobe finish on a complete semi-circle
   rather than being sliced off by the container edge. The lobe is drawn as an
   ellipse expressed in percentages, so it keeps touching its neighbours at the
   panel edge however far the tile is stretched. */
function scallopStyle(edge: "top" | "bottom", color: string) {
  return {
    height: `${LOBE_HEIGHT}px`,
    backgroundImage: `radial-gradient(ellipse 50% 100% at 50% ${
      edge === "top" ? "100%" : "0%"
    }, ${color} calc(100% - 1px), transparent 100%)`,
    backgroundSize: `${LOBE_WIDTH}px ${LOBE_HEIGHT}px`,
    backgroundRepeat: "round no-repeat",
  };
}

export type ScallopedPanelProps = {
  children: ReactNode;
  tone?: ScallopTone;
  edges?: "top" | "bottom" | "both" | "none";
  className?: string;
  innerClassName?: string;
};

/* A scalloped edge is a straight band of lobes, so the panel body must meet it
   with a square edge. Rounding the body would cut a notch into the lobes. */
const radiusClasses: Record<"top" | "bottom" | "both" | "none", string> = {
  both: "",
  top: "rounded-b-panel-lg",
  bottom: "rounded-t-panel-lg",
  none: "rounded-panel-lg",
};

/** Editorial panel with a regular sequence of rounded lobes along its edges. */
export function ScallopedPanel({
  children,
  tone = "wine",
  edges = "both",
  className,
  innerClassName,
}: ScallopedPanelProps) {
  const showTop = edges === "top" || edges === "both";
  const showBottom = edges === "bottom" || edges === "both";
  const color = toneColors[tone];

  return (
    <div className={cn("relative", className)}>
      {showTop ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-px -translate-y-full"
          style={scallopStyle("top", color)}
        />
      ) : null}
      <div
        className={cn(
          "relative px-6 py-12 tablet:px-12 tablet:py-16 desktop:px-20",
          radiusClasses[edges],
          toneClasses[tone],
          innerClassName,
        )}
      >
        {children}
      </div>
      {showBottom ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-px translate-y-full"
          style={scallopStyle("bottom", color)}
        />
      ) : null}
    </div>
  );
}

/** Repeated brand phrase strip with a scalloped top edge where it meets a panel. */
export function ScallopStrip({
  children,
  tone = "wine",
  className,
}: {
  children: ReactNode;
  tone?: ScallopTone;
  className?: string;
}) {
  return (
    <div className={cn("relative", className)}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -translate-y-full"
        style={scallopStyle("top", toneColors[tone])}
      />
      <div className={cn("py-5", toneClasses[tone])}>{children}</div>
    </div>
  );
}
