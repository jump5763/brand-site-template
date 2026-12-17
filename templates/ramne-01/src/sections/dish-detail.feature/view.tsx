"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { ArrowLink } from "@/components/shared/arrow-link";
import { Section } from "@/components/shared/section";
import { Image, type BoundImageMedia } from "@/components/ui/Image";
import { cn } from "@/lib/utils";

export type DishDetailProps = {
  id: string;
  categoryLabel: string;
  name: string;
  price: string;
  priceNote: string;
  description: string;
  story: string[];
  orderNote: string;
  backAction: { label: string; href: string };
  orderAction: { label: string; href: string };
  gallery: BoundImageMedia[];
};

const ctaClass =
  "inline-flex h-12 items-center justify-center gap-2 bg-primary px-7 t-eyebrow leading-none text-primary-foreground transition-colors hover:bg-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";

/**
 * One dish screened at full viewport height: the photograph holds the left half
 * of the screen and stays pinned while only the copy column scrolls, so a long
 * description or story never pushes the dish out of sight. Thumbnails stack
 * inside the photo's top-left corner.
 */
export default function DishDetailView({
  id,
  categoryLabel,
  name,
  price,
  priceNote,
  description,
  story,
  orderNote,
  backAction,
  orderAction,
  gallery,
}: DishDetailProps) {
  const headingId = `${id}-heading`;
  // The thumbnail row updates the moment a photo is picked; the picture it
  // replaces stays underneath while the new file fades in over 180ms, so the
  // frame never goes empty or changes size.
  const [activeIndex, setActiveIndex] = useState(0);
  const [previousIndex, setPreviousIndex] = useState<number | null>(null);
  const visibleImage = gallery[activeIndex] ?? gallery[0];
  const orderIsExternal = /^https?:\/\//.test(orderAction.href);

  const selectPhoto = (index: number) => {
    if (index === activeIndex) return;
    setPreviousIndex(activeIndex);
    setActiveIndex(index);
  };
  const orderContent = (
    <>
      <span>{orderAction.label}</span>
      <ArrowRight aria-hidden="true" strokeWidth={1.75} className="size-4 shrink-0" />
    </>
  );

  return (
    <Section
      id={id}
      aria-labelledby={headingId}
      spacing="none"
      container="none"
      className="bg-background"
    >
      <div className="desktop:grid desktop:grid-cols-2 desktop:items-start">
        <div className="relative h-[60svh] min-h-[320px] w-full overflow-hidden bg-secondary desktop:sticky desktop:top-[var(--site-header-h)] desktop:h-[calc(100svh_-_var(--site-header-h))] desktop:min-h-[360px]">
          {previousIndex !== null ? (
            <Image
              media={gallery[previousIndex]}
              loading="eager"
              decoding="async"
              aria-hidden="true"
              className="absolute inset-0 size-full object-cover"
            />
          ) : null}
          <Image
            key={activeIndex}
            media={visibleImage}
            loading="eager"
            decoding="async"
            onAnimationEnd={() => setPreviousIndex(null)}
            className={cn(
              "absolute inset-0 size-full object-cover",
              previousIndex !== null && "motion-safe:animate-image-in",
            )}
          />

          <ul
            aria-label="Dish photos"
            className="absolute left-4 top-4 z-10 flex flex-col gap-2 tablet:left-6 tablet:top-6"
          >
            {gallery.map((image, index) => {
              const isActive = index === activeIndex;
              return (
                <li key={`${image.src}-${index}`}>
                  <button
                    type="button"
                    onClick={() => selectPhoto(index)}
                    aria-pressed={isActive}
                    aria-label={`Show photo: ${image.alt}`}
                    className={cn(
                      "block size-12 overflow-hidden border-2 bg-secondary transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary desktop:size-14",
                      isActive
                        ? "border-primary"
                        : "border-background/70 hover:border-background",
                    )}
                  >
                    <Image
                      media={image}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="flex flex-col px-[var(--site-gutter-x)] py-20 desktop:min-h-[calc(100svh_-_var(--site-header-h))] desktop:justify-center desktop:pl-16 desktop:pr-[var(--site-gutter-x)] desktop:py-24">
          <div className="w-full max-w-[600px]">
            <ArrowLink href={backAction.href} direction="back">
              {backAction.label}
            </ArrowLink>

            <p className="t-eyebrow mt-8 text-primary">{categoryLabel}</p>
            <h1 id={headingId} className="t-h1 mt-3">
              {name}
            </h1>

            <p className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="t-card-title leading-none">
                {price}
              </span>
              <span className="t-caption text-soft">
                {priceNote}
              </span>
            </p>

            <p className="mt-6 t-body text-foreground/75">
              {description}
            </p>

            <div className="mt-8 border-t border-border pt-6">
              <h2 className="t-eyebrow text-muted-foreground">Dish story</h2>
              <div className="mt-4 space-y-4 t-body text-foreground/75">
                {story.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="mt-8 border-t border-border pt-6">
              {orderIsExternal ? (
                <a
                  href={orderAction.href}
                  target="_blank"
                  rel="noreferrer"
                  className={ctaClass}
                >
                  {orderContent}
                </a>
              ) : (
                <Link href={orderAction.href} className={ctaClass}>
                  {orderContent}
                </Link>
              )}
              <p className="mt-3 t-caption text-muted-foreground">
                {orderNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
