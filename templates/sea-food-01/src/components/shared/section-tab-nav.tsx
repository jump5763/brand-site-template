"use client";

import { useEffect, useRef, useState } from "react";
import { SiteContainer } from "@/components/shared/site-container";
import { cn, scrollToSection, stickyStackHeight } from "@/lib/utils";

type SectionTabItem = { id: string; name: string };

type SectionTabBarProps = {
  items: SectionTabItem[];
  label: string;
};

/** Extra slack so a section reached by a jump still counts as the active tab. */
const ACTIVE_SLACK = 8;

export function SectionTabBar({ items, label }: SectionTabBarProps) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");
  const itemIds = items.map((item) => item.id).join("|");
  const correctedHash = useRef(false);

  useEffect(() => {
    const ids = itemIds.split("|").filter(Boolean);

    const update = () => {
      const offset = stickyStackHeight() + ACTIVE_SLACK;
      let current = ids[0] ?? "";
      for (const id of ids) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= offset) current = id;
      }
      setActiveId(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [itemIds]);

  // A `#hash` landing is scrolled by the browser; repeat it with the measured
  // offset so the heading ends up below the sticky chrome everywhere.
  useEffect(() => {
    if (correctedHash.current) return;
    correctedHash.current = true;
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    const target = document.getElementById(id);
    if (target) scrollToSection(target);
  }, []);

  const handleSelect = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    event.preventDefault();
    scrollToSection(target);
    window.history.replaceState(null, "", `#${id}`);
    setActiveId(id);
  };

  return (
    <div
      data-section-tab-bar=""
      className="sticky top-14 z-30 border-y border-primary/25 bg-background tablet:top-[72px]"
    >
      <SiteContainer>
        <nav
          aria-label={label}
          className="-mx-1 overflow-x-auto py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {/* w-max + auto margins centres the row while it fits, then scrolls from the start when it does not. */}
          <div className="mx-auto flex w-max items-center gap-1 px-1">
            {items.map((item) => {
              const active = item.id === activeId;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(event) => handleSelect(event, item.id)}
                  aria-current={active ? "location" : undefined}
                  className={cn(
                    "inline-flex min-h-[44px] shrink-0 items-center rounded-full px-4 font-body text-[14px] leading-[1.5] font-medium transition-colors duration-200",
                    active ? "bg-secondary text-primary" : "text-foreground hover:text-primary",
                  )}
                >
                  {item.name}
                </a>
              );
            })}
          </div>
        </nav>
      </SiteContainer>
    </div>
  );
}
