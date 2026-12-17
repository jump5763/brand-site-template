"use client";

import { useEffect, useState } from "react";

import { DishCard } from "@/components/shared/dish-card";
import { Section } from "@/components/shared/section";
import type { BoundImageMedia } from "@/components/ui/Image";
import { cn } from "@/lib/utils";

export type MenuCatalogProps = {
  id: string;
  title: string[];
  intro: string;
  categories: {
    id: string;
    label: string;
    items: {
      name: string;
      description: string;
      price: string;
      media: BoundImageMedia;
      href?: string;
    }[];
  }[];
};

const gridClass =
  "mt-6 grid grid-cols-2 gap-x-3 gap-y-10 mobile-xs:grid-cols-1 tablet:grid-cols-3 tablet:gap-x-4 desktop:grid-cols-4 desktop:gap-x-6 wide:grid-cols-5";

/**
 * Full menu on one page: every category is rendered, and the category strip
 * scrolls to its group instead of filtering the list.
 */
export default function MenuCatalogView({
  id,
  title,
  intro,
  categories,
}: MenuCatalogProps) {
  const headingId = `${id}-heading`;
  const [activeAnchor, setActiveAnchor] = useState<string | null>(null);

  useEffect(() => {
    const targets = categories
      .map((category) => document.getElementById(`${id}-${category.id}`))
      .filter((element): element is HTMLElement => element !== null);
    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (current) setActiveAnchor(current.target.id);
      },
      { rootMargin: "-30% 0px -55% 0px" },
    );

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [categories, id]);

  return (
    <Section
      id={id}
      aria-labelledby={headingId}
      spacing="standard"
      className="bg-background"
    >
      <div className="grid gap-6 desktop:grid-cols-[1.1fr_0.9fr] desktop:items-end">
        <h1 id={headingId} className="t-h1">
          {title.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h1>
        <p className="max-w-[44ch] t-body-lg text-foreground/65 desktop:justify-self-end">
          {intro}
        </p>
      </div>

      <nav
        aria-label="Menu categories"
        className="mt-10 border-b border-border bg-background desktop:mt-14 tablet:sticky tablet:top-[var(--site-header-h)] tablet:z-20"
      >
        <ul className="flex w-full items-start justify-start gap-6 overflow-x-auto tablet:gap-8">
          {categories.map((category) => {
            const anchor = `${id}-${category.id}`;
            const isActive = activeAnchor === anchor;
            return (
              <li
                key={category.id}
                className={cn(
                  "-mb-px shrink-0 border-b-2 transition-colors",
                  isActive ? "border-primary" : "border-transparent",
                )}
              >
                <a
                  href={`#${anchor}`}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "inline-flex min-h-11 items-center py-3 t-eyebrow transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary tablet:min-h-0",
                    isActive
                      ? "text-primary"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {category.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="divide-y divide-border">
        {categories.map((category) => {
          const anchor = `${id}-${category.id}`;
          const categoryHeadingId = `${anchor}-heading`;
          return (
            <section
              key={category.id}
              id={anchor}
              aria-labelledby={categoryHeadingId}
              className="scroll-mt-6 py-9 tablet:scroll-mt-28"
            >
              <h2
                id={categoryHeadingId}
                className="t-h4 text-muted-foreground"
              >
                {category.label}
                <span className="ml-2 t-caption text-soft">
                  / {String(category.items.length).padStart(2, "0")}
                </span>
              </h2>
              <ul className={gridClass}>
                {category.items.map((item) => (
                  <li key={item.name}>
                    <DishCard
                      layout="stack"
                      name={item.name}
                      description={item.description}
                      price={item.price}
                      media={item.media}
                      href={item.href}
                    />
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </Section>
  );
}
