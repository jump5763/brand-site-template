import type { ComponentPropsWithRef } from "react";

import { cn } from "@/lib/utils";

type GoogleMapProps = Omit<
  ComponentPropsWithRef<"div">,
  "children" | "dangerouslySetInnerHTML"
> & {
  apiKey?: string;
  /** "place" frames one verified location; "search" frames an area of matches. */
  mode?: "place" | "search";
  query: string;
  zoom?: number;
  /** "eager" starts the embed immediately so a load watchdog is meaningful. */
  frameLoading?: "lazy" | "eager";
  onFrameLoad?: () => void;
};

const MAP_API_KEY = "AIzaSyB__Z322kpAr4jZbdZBXKSGyxRs9ypfxlw";
const DEFAULT_QUERY = "place_id:ChIJ4zGFAZpYwokRGUGph3Mf37k";

function GoogleMap({
  apiKey = MAP_API_KEY,
  mode = "place",
  query = DEFAULT_QUERY,
  zoom = 16,
  title = "Interactive Google map",
  frameLoading = "lazy",
  onFrameLoad,
  className,
  ref,
  ...props
}: GoogleMapProps) {
  const params = new URLSearchParams({
    key: apiKey,
    q: query,
    zoom: String(zoom),
  });

  return (
    <div ref={ref} className={cn("size-full", className)} {...props}>
      <iframe
        src={`https://www.google.com/maps/embed/v1/${mode}?${params}`}
        title={title}
        loading={frameLoading}
        referrerPolicy="no-referrer-when-downgrade"
        onLoad={onFrameLoad}
        className="size-full border-0"
      />
    </div>
  );
}

export { GoogleMap, type GoogleMapProps };
