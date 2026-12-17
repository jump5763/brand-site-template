import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/** Small monospaced label used for item numbers, captions, and footer headings. */
export function MonoLabel({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span className={cn("t-eyebrow", className)}>
      {children}
    </span>
  );
}
