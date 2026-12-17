"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";

import { ArrowLink } from "@/components/shared/arrow-link";
import { SiteContainer } from "@/components/shared/site-container";
import { cn } from "@/lib/utils";

export type SiteHeaderProps = {
  id: string;
  wordmark: string;
  links: { label: string; href: string }[];
  utility: { label: string; href: string };
};

const pathOf = (href: string) => href.split("#")[0] || "/";

export default function SiteHeaderView({
  id,
  wordmark,
  links,
  utility,
}: SiteHeaderProps) {
  const pathname = usePathname();
  // The drawer stays open only for the path it was opened on, so a route
  // change closes it without a state-syncing effect.
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelId = `${id}-menu`;

  // Escape, the backdrop, and the toggle hand focus back to the toggle; a link
  // that navigates away moves it to the new page instead.
  const closeDrawer = useCallback((refocus: boolean) => {
    setOpenPath(null);
    if (refocus) toggleRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      closeDrawer(true);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, closeDrawer]);

  const isActive = (href: string) => {
    const target = pathOf(href);
    return target === "/" ? pathname === "/" : pathname.startsWith(target);
  };

  return (
    <header
      id={id}
      data-codeforma-layout-slot="header"
      className="sticky top-0 z-50 bg-foreground text-background"
    >
      <SiteContainer>
        <div className="flex h-[54px] items-center justify-between gap-4 desktop:h-[58px]">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center t-eyebrow leading-none transition-opacity hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-background tablet:min-h-0"
          >
            {wordmark}
          </Link>

          <nav aria-label="Main" className="hidden tablet:block">
            <ul className="flex items-center gap-7 desktop:gap-9">
              {links.map((link) => (
                <li key={link.href + link.label}>
                  <Link
                    href={link.href}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    className={cn(
                      "t-eyebrow leading-none text-background/70 underline-offset-[9px] transition-colors hover:text-background focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-background",
                      isActive(link.href) &&
                        "text-background underline decoration-1",
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="hidden tablet:block">
            <ArrowLink href={utility.href} tone="paper">
              {utility.label}
            </ArrowLink>
          </div>

          <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() =>
              setOpenPath((current) => (current === pathname ? null : pathname))
            }
            className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 t-eyebrow leading-none text-background focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-background tablet:min-h-0 tablet:min-w-0 tablet:hidden"
          >
            {open ? (
              <X className="size-4" aria-hidden="true" />
            ) : (
              <Menu className="size-4" aria-hidden="true" />
            )}
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </SiteContainer>

      {open ? (
        <button
          type="button"
          aria-label="Close menu"
          onClick={() => closeDrawer(true)}
          className="fixed inset-x-0 bottom-0 top-[var(--site-header-h)] block w-full cursor-default bg-foreground/55 motion-safe:animate-in motion-safe:fade-in-0 motion-safe:duration-media tablet:hidden"
        />
      ) : null}

      <div
        id={panelId}
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100svh_-_var(--site-header-h))] overflow-y-auto overscroll-contain border-t border-background/15 bg-foreground shadow-[0_18px_40px_-24px_rgba(0,0,0,0.55)] motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-top-2 motion-safe:duration-panel tablet:hidden"
      >
        <SiteContainer>
          <nav aria-label="Main" className="py-2">
            <ul>
              {links.map((link) => (
                <li key={link.href + link.label} className="border-b border-background/10">
                  <Link
                    href={link.href}
                    onClick={() => setOpenPath(null)}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    className={cn(
                      "flex min-h-11 items-center justify-between py-3.5 t-body text-background/75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background",
                      isActive(link.href) && "text-background underline underline-offset-4",
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="py-5">
              <ArrowLink href={utility.href} tone="paper" onClick={() => setOpenPath(null)}>
                {utility.label}
              </ArrowLink>
            </div>
          </nav>
        </SiteContainer>
      </div>
    </header>
  );
}
