"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties, FocusEvent } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Image } from "@/components/ui/Image";
import type { BoundImageMedia } from "@/components/ui/Image";

export type FeaturedItem = {
  slug: string;
  name: string;
  description: string;
  price: string;
  image: BoundImageMedia;
  href: string;
};

const TILTS = [-2, 2.5, -1, 1.5];
const OFFSET_Y = [0, 14, -14, 8];
const OFFSET_X = [0, 10, 6, 4];

// `--slot` is the column distance between a card and its row's centre:
// tablet 2 columns → ±0.5 (the centre seam of that row), desktop single row →
// `(n - 1) / 2 - i` (the row's centre column). The base utility keeps 0 (the
// expanded state) so the single-column mobile stack never shifts sideways, and
// the fallback in `cardTransform` matches it.
function seamSlot(index: number) {
  return index % 2 === 0 ? 0.5 : -0.5;
}

function centreSlot(index: number, total: number) {
  return (total - 1) / 2 - index;
}

// The pile-to-row motion is a single scroll-driven custom property. Every card
// reads it through `var(--deck-p, 1)`, so the markup without JavaScript (or with
// reduced motion) renders the fully expanded grid.
function cardTransform(index: number) {
  const tilt = TILTS[index % TILTS.length];
  const offsetY = OFFSET_Y[index % OFFSET_Y.length];
  const offsetX = OFFSET_X[index % OFFSET_X.length];

  return `translateX(calc(var(--slot, 0) * (1 - var(--deck-p, 1)) * (100% + var(--deck-gap)))) translateX(calc((1 - var(--deck-p, 1)) * ${offsetX}px)) translateY(calc((1 - var(--deck-p, 1)) * ${offsetY}px)) rotate(calc((1 - var(--deck-p, 1)) * ${tilt}deg))`;
}

export default function FeaturedDeck({ items }: { items: FeaturedItem[] }) {
  const deckRef = useRef<HTMLDivElement | null>(null);
  const pinnedRef = useRef(false);
  const applyRef = useRef<() => void>(() => {});

  useEffect(() => {
    const deck = deckRef.current;
    if (!deck) return;

    const desktopQuery = window.matchMedia("(min-width: 768px)");
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const apply = () => {
      if (pinnedRef.current || !desktopQuery.matches || reducedMotionQuery.matches) {
        deck.style.setProperty("--deck-p", "1");
        return;
      }

      const startY = window.innerHeight * 0.9;
      const endY = window.innerHeight * 0.3;
      const progress = (startY - deck.getBoundingClientRect().top) / (startY - endY);
      const clamped = Math.min(1, Math.max(0, progress));
      deck.style.setProperty("--deck-p", clamped.toFixed(4));
    };

    applyRef.current = apply;

    const schedule = () => {
      if (frame !== 0) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        apply();
      });
    };

    apply();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    desktopQuery.addEventListener("change", apply);
    reducedMotionQuery.addEventListener("change", apply);

    return () => {
      if (frame !== 0) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      desktopQuery.removeEventListener("change", apply);
      reducedMotionQuery.removeEventListener("change", apply);
      applyRef.current = () => {};
    };
  }, []);

  const handleFocusCapture = () => {
    pinnedRef.current = true;
    applyRef.current();
  };

  const handleBlurCapture = (event: FocusEvent<HTMLDivElement>) => {
    const next = event.relatedTarget;
    if (next instanceof Node && event.currentTarget.contains(next)) return;
    pinnedRef.current = false;
    applyRef.current();
  };

  return (
    <div
      ref={deckRef}
      onFocusCapture={handleFocusCapture}
      onBlurCapture={handleBlurCapture}
      className="relative grid grid-cols-1 gap-[var(--deck-gap)] [--deck-gap:24px] [--deck-cols:1] tablet:grid-cols-2 tablet:[--deck-gap:16px] tablet:[--deck-cols:2] desktop:grid-cols-[repeat(var(--deck-cols),minmax(0,1fr))] desktop:[--deck-gap:24px]"
      style={{ "--deck-cols": items.length } as CSSProperties}
    >
      {items.map((item, index) => (
        <article
          key={item.slug}
          className="relative flex h-full flex-col overflow-hidden rounded-[16px] border border-border bg-background transition-colors duration-200 hover:border-primary [--slot:0] tablet:[--slot:var(--slot-2col)] desktop:[--slot:var(--slot-row)]"
          style={{
            ...({
              "--slot-2col": seamSlot(index),
              "--slot-row": centreSlot(index, items.length),
            } as CSSProperties),
            zIndex: items.length - index,
            transform: cardTransform(index),
            willChange: "transform",
          }}
        >
          {/* The photo is inset 8px, so its 8px radius stays concentric with the
              16px card corner. */}
          <div className="p-[8px]">
            <Image
              media={item.image}
              className="aspect-[16/9] w-full rounded-[8px] object-cover tablet:aspect-[4/3]"
            />
          </div>
          <div className="flex flex-1 flex-col gap-[16px] p-[24px]">
            <div className="flex flex-wrap items-baseline justify-between gap-x-[16px] gap-y-[4px]">
              <h3 className="type-h5 font-heading text-primary">{item.name}</h3>
              <span className="type-body shrink-0 font-medium text-primary">{item.price}</span>
            </div>
            <p className="type-small line-clamp-2 text-primary">{item.description}</p>
            <div className="mt-auto pt-[8px]">
              <Link
                href={item.href}
                className="inline-flex min-h-[44px] items-center gap-[8px] type-body font-medium leading-none text-primary underline decoration-[1.5px] underline-offset-[6px] transition-colors duration-200 hover:decoration-2"
              >
                View details<span className="sr-only"> for {item.name}</span>
                <ArrowRight className="size-[16px]" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
