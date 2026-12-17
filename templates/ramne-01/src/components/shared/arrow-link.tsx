import Link from "next/link";
import type { MouseEventHandler, ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";

export type ArrowLinkTone = "ink" | "paper" | "red";
/** `forward` points right and trails the label; `back` points left and leads it. */
export type ArrowLinkDirection = "forward" | "back";

const toneClasses: Record<ArrowLinkTone, string> = {
  ink: "text-foreground hover:text-primary focus-visible:outline-primary",
  paper: "text-background hover:text-background/70 focus-visible:outline-background",
  red: "text-primary hover:text-foreground focus-visible:outline-primary",
};

export type ArrowLinkProps = {
  href: string;
  children: ReactNode;
  tone?: ArrowLinkTone;
  direction?: ArrowLinkDirection;
  className?: string;
  /** Renders above the link in a stacked card instead of inline. */
  align?: "start" | "end";
  onClick?: MouseEventHandler<HTMLAnchorElement>;
};

/**
 * The site's single primary transition: plain label plus a 16px arrow.
 * Internal paths use the router; absolute URLs open in a new tab.
 */
export function ArrowLink({
  href,
  children,
  tone = "ink",
  direction = "forward",
  className,
  align = "start",
  onClick,
}: ArrowLinkProps) {
  const classes = cn(
    "group inline-flex min-h-11 items-center gap-2 t-eyebrow leading-none transition-colors hover:underline hover:underline-offset-[6px] tablet:min-h-0",
    align === "end" ? "justify-end text-right" : "justify-start text-left",
    toneClasses[tone],
    className,
  );
  const Arrow = direction === "back" ? ArrowLeft : ArrowRight;
  const arrow = (
    <Arrow
      aria-hidden="true"
      strokeWidth={1.75}
      className={cn(
        "size-4 shrink-0 transition-transform duration-200",
        direction === "back" ? "group-hover:-translate-x-1" : "group-hover:translate-x-1",
      )}
    />
  );
  const label = <span>{children}</span>;
  const content =
    direction === "back" ? (
      <>
        {arrow}
        {label}
      </>
    ) : (
      <>
        {label}
        {arrow}
      </>
    );

  if (/^https?:\/\//.test(href)) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className={classes}
        onClick={onClick}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} onClick={onClick}>
      {content}
    </Link>
  );
}
