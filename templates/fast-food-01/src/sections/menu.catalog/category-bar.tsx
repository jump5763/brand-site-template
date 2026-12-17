"use client";

import { useEffect, useRef, useState } from "react";

import { SiteContainer } from "@/components/shared/site-container";
import { cn } from "@/lib/utils";

type CategoryAnchor = { slug: string; title: string };

export default function CategoryBar({ categories }: { categories: CategoryAnchor[] }) {
  const barRef = useRef<HTMLDivElement | null>(null);
  const [activeSlug, setActiveSlug] = useState(categories[0]?.slug ?? null);

  useEffect(() => {
    const blocks = categories.flatMap(({ slug }) => {
      const element = document.getElementById(slug);
      return element ? [{ slug, element }] : [];
    });
    if (blocks.length === 0) return;

    const firstSlug = blocks[0].slug;
    const sync = () => {
      const barBottom = barRef.current?.getBoundingClientRect().bottom ?? 0;
      let next = firstSlug;
      for (const block of blocks) {
        if (block.element.getBoundingClientRect().top <= barBottom) next = block.slug;
      }
      setActiveSlug(next);
    };

    const observer = new IntersectionObserver(sync, {
      rootMargin: "-64px 0px -55% 0px",
    });
    for (const block of blocks) observer.observe(block.element);
    sync();

    return () => observer.disconnect();
  }, [categories]);

  if (categories.length === 0) return null;

  return (
    <div
      ref={barRef}
      className="sticky top-0 z-20 border-y border-primary/15 bg-secondary text-secondary-foreground"
    >
      <SiteContainer>
        <nav aria-label="Menu categories">
          <ul className="flex gap-[24px] overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {categories.map((category) => {
              const active = category.slug === activeSlug;
              return (
                <li key={category.slug} className="shrink-0">
                  <a
                    href={`#${category.slug}`}
                    aria-current={active ? "true" : undefined}
                    className={cn(
                      "flex min-h-[56px] items-center whitespace-nowrap border-b-[1.5px] px-[12px] type-body font-medium transition-colors duration-200 desktop:px-[16px]",
                      active
                        ? "border-primary text-primary"
                        : "border-transparent hover:underline hover:decoration-[1.5px] hover:underline-offset-[6px]",
                    )}
                  >
                    {category.title}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </SiteContainer>
    </div>
  );
}
