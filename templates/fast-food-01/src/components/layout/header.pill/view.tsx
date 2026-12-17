"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";

import { SiteContainer } from "@/components/shared/site-container";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export type HeaderNavItem = { label: string; href: string };

export type HeaderPillProps = {
  id: string;
  brandName: string;
  navigation: HeaderNavItem[];
  action: { label: string; href: string };
};

// The bar floats over the page without a surface of its own, so each control
// carries a faint drop shadow to stay legible where the backdrop is busy.
const controlShadow = "shadow-[0_1px_2px_rgba(29,29,31,0.10),0_2px_8px_rgba(29,29,31,0.06)]";

const pillClass = `inline-flex h-[44px] items-center justify-center rounded-full bg-card px-[16px] text-[14px] font-medium leading-none text-primary ${controlShadow} transition-colors duration-200 hover:bg-secondary desktop:h-[48px] desktop:px-[24px] desktop:text-[16px]`;

function isActive(pathname: string, href: string) {
  if (!href.startsWith("/")) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function HeaderPillView({
  id,
  brandName,
  navigation,
  action,
}: HeaderPillProps) {
  const pathname = usePathname() ?? "/";
  const headerRef = useRef<HTMLElement | null>(null);

  // Collapse out of the way while the page moves forward, return as soon as the
  // reader moves back up, so the wordmark and links never stay in the way.
  // The pathname travels with the flag so a new route starts expanded without
  // pushing a state update from inside the effect.
  const [collapse, setCollapse] = useState({ pathname, collapsed: false });
  const collapsed = collapse.pathname === pathname && collapse.collapsed;
  const setCollapsed = useCallback(
    (value: boolean) => setCollapse({ pathname, collapsed: value }),
    [pathname],
  );
  const lastScrollY = useRef(0);
  // An in-page anchor jump is a smooth, scripted scroll; its deltas say nothing
  // about the reader's intent, so the bar holds its current state until the
  // jump goes quiet.
  const suppressUntil = useRef(0);

  // The bar has no surface of its own, so the wordmark borrows the contrast of
  // whatever sits behind it. Dark backdrops mark themselves with
  // data-header-tone="dark"; every other section keeps the burgundy wordmark.
  const [overDark, setOverDark] = useState(false);

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const measure = () => {
      const probe = (headerRef.current?.offsetHeight ?? 0) / 2;
      let dark = false;
      const bands = document.querySelectorAll<HTMLElement>('[data-header-tone="dark"]');
      for (const band of Array.from(bands)) {
        const rect = band.getBoundingClientRect();
        if (rect.top <= probe && rect.bottom >= probe) {
          dark = true;
          break;
        }
      }
      setOverDark(dark);
    };

    // Small scrolls are ignored until they add up, so the bar does not flicker
    // on trackpad jitter and only retracts once the reader clearly moves on.
    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastScrollY.current;

      if (y <= 96) {
        setCollapsed(false);
        lastScrollY.current = y;
      } else if (performance.now() < suppressUntil.current) {
        // Mid-jump: keep the bar as it was and let the hold lapse once quiet.
        suppressUntil.current = performance.now() + 140;
        lastScrollY.current = y;
      } else if (delta > 12) {
        setCollapsed(true);
        lastScrollY.current = y;
      } else if (delta < -8) {
        setCollapsed(false);
        lastScrollY.current = y;
      }

      measure();
    };

    // Anchor jumps scroll the page without any pointer or key intent to read,
    // so hold the state through the whole jump and let it lapse once quiet.
    const holdThroughJump = () => {
      suppressUntil.current = performance.now() + 200;
    };

    // A click on the current hash does not fire hashchange but still scrolls,
    // so in-page links arm the same hold before the browser moves the page.
    // The jump itself carries no reader intent to read from scroll deltas, so
    // the bar follows the destination instead: it retracts when the jump lands
    // further down the page and returns when the jump lands further up.
    const onClick = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      const link = target?.closest('a[href^="#"]');
      if (!link) return;

      holdThroughJump();

      const hash = link.getAttribute("href") ?? "";
      const destination =
        hash.length > 1 ? document.getElementById(hash.slice(1)) : null;
      if (!destination) return;

      const destinationTop = destination.getBoundingClientRect().top;
      const barHeight = headerRef.current?.offsetHeight ?? 0;

      if (destinationTop > barHeight + 8) {
        setCollapsed(true);
      } else if (destinationTop < -8) {
        setCollapsed(false);
      }
    };

    measure();
    const frame = window.requestAnimationFrame(measure);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("hashchange", holdThroughJump);
    document.addEventListener("click", onClick);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("hashchange", holdThroughJump);
      document.removeEventListener("click", onClick);
    };
  }, [pathname, setCollapsed]);

  return (
    <header
      id={id}
      ref={headerRef}
      data-codeforma-layout-slot="header"
      onFocusCapture={() => setCollapsed(false)}
      className={cn(
        "fixed inset-x-0 top-0 z-30 bg-transparent transition-transform duration-300 ease-in-out motion-reduce:transition-none",
        collapsed ? "-translate-y-full" : "translate-y-0",
      )}
    >
      <SiteContainer className="flex items-center justify-between gap-[24px] py-[16px] desktop:py-[24px]">
        <Link
          href="/"
          className="rounded-[8px]"
          aria-label={`${brandName} home`}
        >
          <span
            className={cn(
              "type-h4 font-heading uppercase tracking-[0.01em] transition-colors duration-200",
              overDark ? "text-accent-foreground" : "text-primary",
            )}
          >
            {brandName}
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden tablet:block">
          <ul className="flex items-center gap-[8px]">
            {navigation.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      pillClass,
                      active &&
                        "underline decoration-[1.5px] underline-offset-[6px]",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
            <li>
              <a
                href={action.href}
                className={cn(
                  "inline-flex h-[44px] items-center justify-center rounded-full bg-primary px-[16px] text-[14px] font-medium leading-none text-primary-foreground transition-colors duration-200 hover:bg-primary/90 desktop:h-[48px] desktop:px-[24px] desktop:text-[16px]",
                  controlShadow,
                )}
              >
                {action.label}
              </a>
            </li>
          </ul>
        </nav>

        <div className="tablet:hidden">
          <Sheet>
            <SheetTrigger
              aria-label="Open menu"
              className={cn(
                "inline-flex size-[44px] items-center justify-center rounded-full border border-border bg-card text-primary transition-colors duration-200 hover:bg-secondary",
                controlShadow,
              )}
            >
              <Menu className="size-[20px]" aria-hidden="true" />
            </SheetTrigger>
            <SheetContent
              side="right"
              aria-describedby={undefined}
              className="w-full max-w-none overflow-y-auto bg-background p-0 sm:max-w-none [&>button]:right-[var(--site-gutter-x)] [&>button]:top-[22.5px] [&>button]:flex [&>button]:size-[44px] [&>button]:items-center [&>button]:justify-center [&>button]:rounded-full [&>button]:border [&>button]:border-border [&>button]:bg-card [&>button]:opacity-100 [&>button]:transition-colors [&>button]:duration-200 [&>button]:hover:bg-secondary [&>button_svg]:size-[20px]"
            >
              <div className="px-[var(--site-gutter-x)] py-[16px] pr-[68px]">
                <SheetTitle className="type-h4 font-heading uppercase tracking-[0.01em] text-primary">
                  {brandName}
                </SheetTitle>
              </div>
              <nav aria-label="Mobile" className="px-[var(--site-gutter-x)] pt-[8px] pb-[24px]">
                <ul className="flex flex-col gap-[8px]">
                  {navigation.map((item) => {
                    const active = isActive(pathname, item.href);
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          aria-current={active ? "page" : undefined}
                          className={cn(
                            "flex min-h-[44px] items-center rounded-full bg-card px-[16px] type-body font-medium text-primary",
                            active &&
                              "underline decoration-[1.5px] underline-offset-[6px]",
                          )}
                        >
                          {item.label}
                        </Link>
                      </li>
                    );
                  })}
                  <li>
                    <a
                      href={action.href}
                      className="flex min-h-[44px] items-center rounded-full bg-primary px-[16px] type-body font-medium text-primary-foreground"
                    >
                      {action.label}
                    </a>
                  </li>
                </ul>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </SiteContainer>
    </header>
  );
}
