"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { ctaSurface } from "@/components/shared/capsule-link";
import { iconControl, iconControlTone } from "@/components/shared/icon-control";
import { cn } from "@/lib/utils";

export type NavCapsuleProps = {
  id: string;
  brandName: string;
  menuLabel: string;
  menuTitle: string;
  links: { label: string; href: string }[];
  orderAction: { label: string; href: string };
};

function useIsActive(href: string) {
  const pathname = usePathname() ?? "/";
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function NavLink({
  href,
  label,
  className,
  onNavigate,
}: {
  href: string;
  label: string;
  className?: string;
  onNavigate?: () => void;
}) {
  const active = useIsActive(href);
  return (
    <Link
      href={href}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={cn(
        "t-body font-medium text-foreground underline-offset-[10px] transition-colors duration-200 hover:underline hover:decoration-[1.5px]",
        active ? "underline decoration-[2px]" : "no-underline",
        className,
      )}
    >
      {label}
    </Link>
  );
}

function OrderAction({
  action,
  className,
  onNavigate,
}: {
  action: { label: string; href: string };
  className?: string;
  onNavigate?: () => void;
}) {
  const classes = cn(ctaSurface, className);
  if (action.href.startsWith("/")) {
    return (
      <Link href={action.href} className={classes} onClick={onNavigate}>
        {action.label}
      </Link>
    );
  }
  return (
    <a href={action.href} className={classes} onClick={onNavigate} target="_blank" rel="noreferrer noopener">
      {action.label}
    </a>
  );
}

export default function NavCapsuleView({
  id,
  brandName,
  menuLabel,
  menuTitle,
  links,
  orderAction,
}: NavCapsuleProps) {
  return (
    /* The header floats above the page and never paints a band of its own, so
       the section underneath keeps its background colour right up to the top
       edge. Each page's first section reserves the header height instead (see
       the `main [data-page-id] > section:first-child` rule in globals.css). */
    <header
      id={id}
      data-codeforma-layout-slot="header"
      className="fixed inset-x-0 top-0 z-50 w-full"
    >
      <div className="container-site">
        {/* The capsule is sized by one uniform inset instead of a fixed height
            plus separate side padding, so the action capsule keeps exactly the
            same gap above, below, and to its right. */}
        <div className="mt-4 grid grid-cols-[1fr_auto] items-center gap-2 rounded-full border border-primary bg-muted p-2 shadow-[0_18px_40px_-32px_rgba(84,31,3,0.75)] tablet:mt-6 tablet:grid-cols-[1fr_auto_1fr] tablet:gap-3 tablet:p-3">
          <Link
            href="/"
            className="flex min-h-12 items-center justify-self-start rounded-full pl-3"
            aria-label={`${brandName} home`}
          >
            <span className="t-h5 whitespace-nowrap leading-none text-foreground">
              {brandName}
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center justify-center gap-8 tablet:flex">
            {links.map((link) => (
              <NavLink key={link.href} href={link.href} label={link.label} />
            ))}
          </nav>

          <div className="hidden items-center justify-self-end tablet:flex">
            <OrderAction action={orderAction} />
          </div>

          {/* The bar keeps one control on mobile: the menu. Ordering lives inside
              the drawer so the collapsed capsule stays quiet at 375px. */}
          <div className="flex items-center justify-self-end tablet:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <button
                  type="button"
                  aria-label={menuLabel}
                  className={cn(iconControl, iconControlTone.light, "size-12")}
                >
                  <Menu aria-hidden="true" strokeWidth={1.5} className="size-5" />
                </button>
              </SheetTrigger>
              {/* The drawer is the whole screen on mobile: the sheet primitive
                  defaults to 75% width and a 384px cap, which left a strip of
                  page showing on the left at 430px and from 640px up. */}
              <SheetContent
                side="right"
                hideClose
                className="flex h-full w-full max-w-none flex-col bg-muted p-0 sm:max-w-none"
              >
                {/* The drawer opens with the same capsule the bar shows, so the
                    close control lands exactly where the menu trigger was. */}
                <div className="container-site shrink-0">
                  <div className="mt-4 flex items-center justify-between rounded-full border border-primary bg-muted p-2">
                    <span className="pl-3 t-h5 leading-none text-foreground">{brandName}</span>
                    <SheetClose asChild>
                      <button
                        type="button"
                        aria-label="Close menu"
                        className={cn(iconControl, iconControlTone.light, "size-12")}
                      >
                        <X aria-hidden="true" strokeWidth={1.5} className="size-5" />
                      </button>
                    </SheetClose>
                  </div>
                </div>

                <div className="container-site flex-1 overflow-y-auto pb-8">
                  {/* Radix needs a title for screen readers; the visible drawer
                      opens straight into the links under the capsule. */}
                  <SheetTitle className="sr-only">{menuTitle}</SheetTitle>
                  <nav aria-label="Mobile" className="mt-8 flex flex-col">
                    {links.map((link) => (
                      <SheetClose asChild key={link.href}>
                        <Link
                          href={link.href}
                          className="border-b border-primary/15 py-4 font-heading t-h3 text-foreground"
                        >
                          {link.label}
                        </Link>
                      </SheetClose>
                    ))}
                  </nav>
                  <SheetClose asChild>
                    {orderAction.href.startsWith("/") ? (
                      <Link href={orderAction.href} className={cn(ctaSurface, "mt-8 w-full")}>
                        {orderAction.label}
                      </Link>
                    ) : (
                      <a
                        href={orderAction.href}
                        className={cn(ctaSurface, "mt-8 w-full")}
                        target="_blank"
                        rel="noreferrer noopener"
                      >
                        {orderAction.label}
                      </a>
                    )}
                  </SheetClose>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
