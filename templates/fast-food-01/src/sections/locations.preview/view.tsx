"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { Section } from "@/components/shared/section";
import { SiteContainer } from "@/components/shared/site-container";
import { PillButton } from "@/components/shared/pill-button";
import { GoogleMap } from "@/components/ui/google-map";

export type PreviewBranch = {
  slug: string;
  name: string;
  neighborhood: string;
  address: string[];
  phoneDisplay: string;
  phoneHref: string;
  hours: { day: string; time: string }[];
  mapQuery: string;
  directionsHref: string;
  orderHref?: string;
};

export type LocationsPreviewProps = {
  id: string;
  title: string;
  intro: string;
  action: { label: string; href: string };
  branches: PreviewBranch[];
};

// Card width per breakpoint, and the matching half-gap spacer so that the
// first card can sit centred with nothing to its left.
const cardWidthClass =
  "w-[86vw] tablet:w-[72vw] desktop:w-[min(62vw,1200px)]";

const startSpacerClass =
  "w-[calc(50%_-_43vw)] tablet:w-[calc(50%_-_36vw)] desktop:w-[calc(50%_-_min(31vw,600px))]";

const arrowButtonClass =
  "inline-flex size-[48px] shrink-0 items-center justify-center rounded-full border border-primary/30 bg-card text-primary transition-colors duration-200 hover:bg-secondary disabled:cursor-not-allowed disabled:border-border disabled:text-muted-foreground disabled:hover:bg-card";

export default function LocationsPreviewView({
  id,
  title,
  intro,
  action,
  branches,
}: LocationsPreviewProps) {
  const trackRef = useRef<HTMLUListElement | null>(null);
  const slideRefs = useRef<(HTMLLIElement | null)[]>([]);
  const activeRef = useRef(0);
  const pendingIndex = useRef<number | null>(null);
  const settleTimer = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const headingId = `${id}-heading`;
  const count = branches.length;

  const setActive = useCallback((index: number) => {
    activeRef.current = index;
    setActiveIndex((current) => (current === index ? current : index));
  }, []);

  // The card closest to the middle of the strip is the current one. While an
  // arrow step is animating, the arrow owns the state so the buttons do not
  // flicker between cards the strip passes through.
  const readActive = useCallback(() => {
    if (pendingIndex.current !== null) return;

    const track = trackRef.current;
    if (!track || count === 0) return;

    const trackRect = track.getBoundingClientRect();
    const centre = trackRect.left + trackRect.width / 2;
    let nearest = Number.POSITIVE_INFINITY;
    let index = 0;

    slideRefs.current.forEach((slide, slideIndex) => {
      if (!slide) return;
      const rect = slide.getBoundingClientRect();
      const distance = Math.abs(rect.left + rect.width / 2 - centre);
      if (distance < nearest) {
        nearest = distance;
        index = slideIndex;
      }
    });

    setActive(index);
  }, [count, setActive]);

  const centreSlide = useCallback((index: number, behavior: ScrollBehavior = "auto") => {
    const track = trackRef.current;
    const slide = slideRefs.current[index];
    if (!track || !slide) return;

    const trackRect = track.getBoundingClientRect();
    const rect = slide.getBoundingClientRect();

    track.scrollTo({
      left:
        track.scrollLeft +
        (rect.left - trackRect.left) -
        (trackRect.width - rect.width) / 2,
      behavior,
    });
  }, []);

  useEffect(() => {
    if (count === 0) return;
    centreSlide(0);
    readActive();
  }, [count, readActive, centreSlide]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || count === 0) return;

    let frame = 0;

    const onScroll = () => {
      if (frame !== 0) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        readActive();
      });
    };

    // Card widths are viewport based, so re-centre after a resize.
    const onResize = () => centreSlide(activeRef.current);

    track.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    return () => {
      if (frame !== 0) window.cancelAnimationFrame(frame);
      window.clearTimeout(settleTimer.current);
      track.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [count, centreSlide, readActive]);

  if (count === 0) return null;

  const step = (direction: 1 | -1) => {
    const base = pendingIndex.current ?? activeRef.current;
    const target = Math.min(count - 1, Math.max(0, base + direction));
    if (target === base) return;

    pendingIndex.current = target;
    setActive(target);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    centreSlide(target, reducedMotion ? "auto" : "smooth");

    // Hand control back to the scroll position once the step has landed.
    window.clearTimeout(settleTimer.current);
    settleTimer.current = window.setTimeout(() => {
      pendingIndex.current = null;
      readActive();
    }, 700);
  };

  return (
    <Section
      id={id}
      aria-labelledby={headingId}
      spacing="none"
      container="none"
      className="bg-background py-[80px] desktop:py-[96px]"
    >
      <SiteContainer className="text-center">
        <h2 id={headingId} className="type-h2 text-primary">
          {title}
        </h2>
        <p className="prose-measure type-body mx-auto mt-[16px] text-muted-foreground">{intro}</p>
        <div className="mt-[24px] flex justify-center">
          <PillButton href={action.href} variant="primary">
            {action.label}
          </PillButton>
        </div>
      </SiteContainer>

      {/* The strip runs edge to edge and stops at the first and last branch: no
          wrapping, and the half-gap spacers let either end sit centred. */}
      <ul
        ref={trackRef}
        role="group"
        aria-roledescription="carousel"
        aria-label={`${title} carousel`}
        tabIndex={0}
        className="mt-[32px] flex snap-x snap-mandatory gap-[16px] overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden tablet:gap-[24px]"
      >
        <li aria-hidden="true" className={`${startSpacerClass} shrink-0`} />

        {branches.map((branch, index) => (
          <li
            key={branch.slug}
            ref={(element) => {
              slideRefs.current[index] = element;
            }}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${count} — ${branch.name}`}
            className={`flex shrink-0 snap-center ${cardWidthClass}`}
          >
            <article className="flex flex-1 flex-col overflow-hidden rounded-[16px] border border-border bg-card text-card-foreground desktop:grid desktop:grid-cols-2">
              <div className="h-[240px] w-full bg-card desktop:h-full desktop:min-h-[440px]">
                <GoogleMap
                  mode="place"
                  query={branch.mapQuery}
                  zoom={15}
                  title={`Map showing ${branch.name}, ${branch.neighborhood}`}
                />
              </div>

              <div className="flex flex-1 flex-col gap-[16px] p-[24px] tablet:p-[32px]">
                <div>
                  <h3 className="type-h5 text-primary">{branch.name}</h3>
                  <p className="type-small mt-[4px] text-accent">{branch.neighborhood}</p>
                </div>

                <address className="type-body flex flex-col gap-[4px] not-italic text-muted-foreground">
                  {branch.address.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                  <a
                    href={branch.phoneHref}
                    className="mt-[8px] inline-flex min-h-[44px] items-center self-start text-primary underline decoration-1 underline-offset-4 transition-colors duration-200 hover:decoration-2"
                  >
                    {branch.phoneDisplay}
                  </a>
                </address>

                <dl className="grid grid-cols-1 gap-x-[16px] gap-y-[4px] border-t border-border pt-[16px] tablet:grid-cols-2 desktop:grid-cols-1">
                  {branch.hours.map((row) => (
                    <div key={row.day} className="flex items-baseline justify-between gap-[12px]">
                      <dt className="type-caption uppercase tracking-[0.08em] text-muted-foreground">
                        {row.day}
                      </dt>
                      <dd className="type-small text-primary">{row.time}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-auto flex flex-wrap gap-[12px] pt-[8px]">
                  <PillButton href={branch.directionsHref} variant="primary">
                    Get directions
                  </PillButton>
                  {branch.orderHref ? (
                    <PillButton
                      href={branch.orderHref}
                      variant="outline"
                      className="border-primary text-primary"
                    >
                      Order online
                    </PillButton>
                  ) : null}
                </div>
              </div>
            </article>
          </li>
        ))}

        <li aria-hidden="true" className={`${startSpacerClass} shrink-0`} />
      </ul>

      <SiteContainer className="mt-[32px]">
        <div className="flex items-center justify-center gap-[12px]">
          <button
            type="button"
            aria-label="Previous location"
            onClick={() => step(-1)}
            disabled={activeIndex === 0}
            className={arrowButtonClass}
          >
            <ArrowLeft className="size-[20px]" strokeWidth={1.5} aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Next location"
            onClick={() => step(1)}
            disabled={activeIndex === count - 1}
            className={arrowButtonClass}
          >
            <ArrowRight className="size-[20px]" strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
        <p aria-live="polite" className="sr-only">
          Showing {branches[activeIndex]?.name}
        </p>
      </SiteContainer>
    </Section>
  );
}
