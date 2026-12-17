"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { ActionLink } from "@/components/shared/action-link";
import { SiteContainer } from "@/components/shared/site-container";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import type { ResolvedAction } from "@/site-schema/runtime/resolve-link";

export type HeaderNavItem = {
  id: string;
  label: string;
  href: string;
};

export type HeaderProps = {
  id: string;
  brandName: string;
  brandHref: string;
  navLabel: string;
  mobileNavLabel: string;
  toggleLabel: string;
  closeLabel: string;
  items: HeaderNavItem[];
  order: ResolvedAction;
};

function isCurrentPath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function HeaderView({
  id,
  brandName,
  brandHref,
  navLabel,
  mobileNavLabel,
  toggleLabel,
  closeLabel,
  items,
  order,
}: HeaderProps) {
  const pathname = usePathname() ?? "/";
  // The sheet remembers which path it was opened on, so a route change closes
  // it by derivation instead of syncing state inside an effect.
  const [openPathname, setOpenPathname] = useState<string | null>(null);
  const open = openPathname === pathname;
  const setOpen = (next: boolean) => setOpenPathname(next ? pathname : null);

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 768px)");
    const closeOnDesktop = () => {
      if (desktop.matches) setOpenPathname(null);
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, [open]);

  return (
    <header
      id={id}
      data-codeforma-layout-slot="header"
      className="sticky top-0 z-40 bg-background"
    >
      {/* Three tracks from tablet up: brand, centred navigation, actions. The
          navigation therefore sits in the middle of the bar, not beside the brand. */}
      <SiteContainer className="grid h-14 grid-cols-[auto_1fr] items-center gap-3 tablet:h-[72px] tablet:grid-cols-[1fr_auto_1fr]">
        <Link
          href={brandHref}
          className="justify-self-start whitespace-nowrap font-heading text-[24px] leading-none tracking-tight text-primary tablet:text-[26px] desktop:text-[30px]"
        >
          {brandName}
        </Link>

        <nav
          aria-label={navLabel}
          className="hidden justify-self-center tablet:flex tablet:items-center"
        >
          <ul className="flex items-center gap-1">
            {items.map((item) => {
              const current = isCurrentPath(pathname, item.href);
              return (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    aria-current={current ? "page" : undefined}
                    className={cn(
                      "inline-flex min-h-[44px] items-center px-3 font-body text-[16px] leading-[1.6] font-medium transition-colors duration-200 desktop:px-4",
                      current ? "text-primary" : "text-foreground hover:text-primary",
                    )}
                  >
                    <span
                      className={cn(
                        "border-b pb-0.5 transition-colors duration-200",
                        current ? "border-primary" : "border-transparent",
                      )}
                    >
                      {item.label}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2 justify-self-end">
          <ActionLink
            href={order.href}
            label={order.label}
            className="px-4 tablet:px-5 desktop:px-6"
          />

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label={toggleLabel}
                className="inline-flex size-11 items-center justify-center rounded-full border border-primary/30 text-primary transition-colors duration-200 hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 tablet:hidden"
              >
                <Menu aria-hidden="true" className="size-5" strokeWidth={1.5} />
              </button>
            </SheetTrigger>

            <SheetContent
              side="right"
              hideClose
              overlayClassName="bg-foreground/45"
              className="w-[86vw] max-w-[360px] border-l border-primary/20 bg-background p-0 sm:max-w-[360px] tablet:hidden motion-reduce:animate-none"
            >
              <div className="flex h-full flex-col">
                <div className="flex h-14 shrink-0 items-center justify-between gap-4 border-b border-primary/20 px-6">
                  <SheetTitle className="font-heading text-[22px] font-normal leading-none tracking-tight text-primary">
                    {brandName}
                  </SheetTitle>
                  <SheetDescription className="sr-only">{mobileNavLabel}</SheetDescription>
                  <SheetClose asChild>
                    <button
                      type="button"
                      aria-label={closeLabel}
                      className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-primary/30 text-primary transition-colors duration-200 hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    >
                      <X aria-hidden="true" className="size-5" strokeWidth={1.5} />
                    </button>
                  </SheetClose>
                </div>

                <nav aria-label={mobileNavLabel} className="flex-1 overflow-y-auto px-6">
                  <ul className="flex flex-col">
                    {items.map((item) => {
                      const current = isCurrentPath(pathname, item.href);
                      return (
                        <li key={item.id} className="border-b border-primary/15 last:border-b-0">
                          <Link
                            href={item.href}
                            aria-current={current ? "page" : undefined}
                            className={cn(
                              "flex min-h-[56px] items-center font-body text-[18px] leading-[1.6] font-medium transition-colors duration-200",
                              current ? "text-primary" : "text-foreground hover:text-primary",
                            )}
                          >
                            <span
                              className={cn(
                                "border-b pb-0.5 transition-colors duration-200",
                                current ? "border-primary" : "border-transparent",
                              )}
                            >
                              {item.label}
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </nav>

                <div className="shrink-0 border-t border-primary/20 px-6 py-6">
                  <ActionLink href={order.href} label={order.label} className="w-full" />
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </SiteContainer>
    </header>
  );
}
