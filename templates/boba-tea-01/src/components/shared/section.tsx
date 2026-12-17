import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";
import { SiteContainer } from "./site-container";

export type SectionProps = ComponentPropsWithoutRef<"section"> & {
  container?: "site" | "none";
  containerClassName?: string;
};

export function Section({
  container = "site",
  containerClassName,
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section {...props} className={cn("section-band", className)}>
      {container === "site" ? (
        <SiteContainer className={containerClassName}>{children}</SiteContainer>
      ) : (
        children
      )}
    </section>
  );
}
