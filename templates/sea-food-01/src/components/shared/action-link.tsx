import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type ActionLinkProps = {
  href: string;
  label: string;
  variant?: "solid" | "outline" | "inverse";
  className?: string;
};

const baseClasses =
  "inline-flex min-h-[44px] items-center justify-center rounded-full px-5 py-2.5 font-body text-[16px] leading-[1.6] font-medium transition-colors duration-200 tablet:px-6";

const variantClasses = {
  solid: "bg-primary text-primary-foreground hover:bg-primary/90",
  outline: "border border-primary text-primary hover:bg-primary/10",
  inverse: "bg-primary-foreground text-primary hover:bg-secondary",
} as const;

export function ActionLink({ href, label, variant = "solid", className }: ActionLinkProps) {
  return (
    <Link href={href} className={cn(baseClasses, variantClasses[variant], className)}>
      {label}
    </Link>
  );
}

type TextLinkProps = {
  href: string;
  label: string;
  className?: string;
};

export function TextLink({ href, label, className }: TextLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex min-h-[44px] items-center gap-2 font-body text-[16px] leading-[1.6] font-medium text-primary underline decoration-primary/40 underline-offset-[7px] transition-colors duration-200 hover:decoration-primary",
        className,
      )}
    >
      <span>{label}</span>
      <ArrowRight
        aria-hidden="true"
        className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none motion-reduce:transition-none"
        strokeWidth={1.5}
      />
    </Link>
  );
}
