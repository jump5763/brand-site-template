"use client";

import { useEffect, useRef, useState } from "react";
import { SiteContainer } from "@/components/shared/site-container";
import { cn } from "@/lib/utils";

export type MenuCategoriesProps = {
  id: string;
  navLabel: string;
  categories: { id: string; name: string }[];
};

/** Height the floating capsule header reserves, read from the theme token. */
function readNavOffset() {
  const value = getComputedStyle(document.documentElement).getPropertyValue("--nav-offset");
  const parsed = Number.parseFloat(value);
  return Number.isFinite(parsed) ? parsed : 80;
}

export default function MenuCategoriesView({ id, navLabel, categories }: MenuCategoriesProps) {
  const categoryIds = categories.map((category) => category.id).join("|");
  const [activeId, setActiveId] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);
  const dockRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ids = categoryIds.split("|");
    let frame = 0;
    let navOffset = readNavOffset();

    /* Measured positions instead of intersection bands: the tab that lights up
       is always the heading the reader has just scrolled past, and the dock is
       tied to the item list itself rather than to a viewport percentage. */
    const update = () => {
      frame = 0;

      const sections = ids
        .map((categoryId) => document.getElementById(categoryId))
        .filter((element): element is HTMLElement => element !== null);

      if (sections.length === 0) return;

      const line = navOffset + 24;
      let current: string | null = null;
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= line) current = section.id;
      }

      const listEnd = sections[sections.length - 1].getBoundingClientRect().bottom;
      const footer = document.querySelector("footer");
      const footerTop = footer ? footer.getBoundingClientRect().top : Number.POSITIVE_INFINITY;

      setActiveId(current);
      /* The dock belongs to the item list only: it slides in once the first
         heading has passed under the header, and leaves when the list ends or
         the footer reaches the strip it floats over. */
      setVisible(current !== null && listEnd > line && footerTop > window.innerHeight - 96);
    };

    const schedule = () => {
      if (frame !== 0) return;
      frame = window.requestAnimationFrame(update);
    };

    const scheduleFromResize = () => {
      navOffset = readNavOffset();
      schedule();
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", scheduleFromResize);

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", scheduleFromResize);
      if (frame !== 0) window.cancelAnimationFrame(frame);
    };
  }, [categoryIds]);

  /* Keep the highlighted tab inside the horizontally scrolling capsule. */
  useEffect(() => {
    if (!visible || !activeId) return;

    const dock = dockRef.current;
    if (!dock) return;

    const scroller = dock.querySelector("ul");
    if (!scroller || scroller.scrollWidth <= scroller.clientWidth) return;

    const activeLink = Array.from(dock.querySelectorAll<HTMLElement>("ul a")).find(
      (link) => link.getAttribute("href") === `#${activeId}`,
    );

    activeLink?.scrollIntoView({ block: "nearest", inline: "center" });
  }, [activeId, visible]);

  return (
    <div
      id={id}
      aria-hidden={!visible}
      className={cn(
        "pointer-events-none fixed inset-x-0 bottom-0 z-40 pb-4 transition-[transform,opacity] duration-300 ease-out",
        visible ? "translate-y-0 opacity-100" : "translate-y-[calc(100%+32px)] opacity-0",
      )}
    >
      <SiteContainer>
        <div
          ref={dockRef}
          className="pointer-events-auto mx-auto w-fit max-w-full rounded-full border border-primary bg-muted/95 p-1.5 shadow-[0_18px_40px_-32px_rgba(84,31,3,0.75)] backdrop-blur"
        >
          <nav aria-label={navLabel}>
            <ul className="no-scrollbar flex max-w-full items-center gap-1 overflow-x-auto">
              {categories.map((category, index) => {
                const active = category.id === activeId;
                return (
                  <li key={category.id} className="flex shrink-0">
                    <a
                      href={`#${category.id}`}
                      aria-current={active ? "location" : undefined}
                      tabIndex={visible ? undefined : -1}
                      style={{ transitionDelay: visible ? `${Math.min(index, 5) * 40}ms` : "0ms" }}
                      className={cn(
                        /* A fixed height on a block-level pill keeps the label on
                           the capsule's centre line: an inline-level pill inherits
                           the parent line box's descent and drifts upwards. */
                        "flex h-11 items-center justify-center whitespace-nowrap rounded-full px-4 t-body leading-none font-medium transition-[color,background-color,opacity] duration-200",
                        active ? "bg-secondary text-primary" : "text-foreground hover:bg-secondary/60",
                        visible ? "opacity-100" : "opacity-0",
                      )}
                    >
                      {category.name}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </SiteContainer>
    </div>
  );
}
