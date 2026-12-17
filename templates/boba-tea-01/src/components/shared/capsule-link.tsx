import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * The single CTA surface used everywhere: the sky capsule with a bold uppercase
 * label defined by `.cta` in globals.css. Shape, label, and height come from
 * that one class so a hero action, a section action, and an item-card action
 * cannot drift apart.
 */
export const ctaSurface = "cta bg-secondary text-primary hover:bg-secondary/85";

export type CapsuleLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  showArrow?: boolean;
  ariaLabel?: string;
};

export function CapsuleLink({
  href,
  children,
  className,
  showArrow = false,
  ariaLabel,
}: CapsuleLinkProps) {
  const classes = cn(ctaSurface, className);
  const inner = (
    <>
      <span>{children}</span>
      {showArrow ? (
        <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" strokeWidth={1.5} />
      ) : null}
    </>
  );

  if (href.startsWith("/")) {
    return (
      <Link href={href} className={classes} aria-label={ariaLabel}>
        {inner}
      </Link>
    );
  }

  return (
    <a
      href={href}
      className={classes}
      aria-label={ariaLabel}
      target="_blank"
      rel="noreferrer noopener"
    >
      {inner}
    </a>
  );
}

export function TextLink({
  href,
  children,
  className,
  tone = "dark",
}: {
  href: string;
  children: ReactNode;
  className?: string;
  tone?: "dark" | "light";
}) {
  const classes = cn(
    "inline-flex min-h-11 items-center gap-2 t-body font-medium underline underline-offset-[6px] decoration-[1.5px] transition-opacity duration-200 hover:opacity-70",
    tone === "light" ? "text-background focus-visible:outline-background" : "text-foreground",
    className,
  );
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={classes} target="_blank" rel="noreferrer noopener">
      {children}
    </a>
  );
}
