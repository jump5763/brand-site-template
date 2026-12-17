import type { ReactNode } from "react";
import Link from "next/link";

import { cn } from "@/lib/utils";

type PillButtonVariant = "primary" | "light" | "outline";

const variantClasses: Record<PillButtonVariant, string> = {
  primary: "bg-primary text-primary-foreground hover:bg-primary/90",
  light: "bg-background text-primary hover:bg-secondary",
  outline: "border border-current bg-transparent hover:bg-card/20",
};

export type PillButtonProps = {
  href: string;
  children: ReactNode;
  variant?: PillButtonVariant;
  className?: string;
};

const baseClass =
  "inline-flex h-[44px] items-center justify-center rounded-full px-[24px] text-[16px] font-medium leading-none transition-colors duration-200 desktop:h-[48px]";

export function PillButton({
  href,
  children,
  variant = "primary",
  className,
}: PillButtonProps) {
  const classes = cn(baseClass, variantClasses[variant], className);
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={classes}>
      {children}
    </a>
  );
}
