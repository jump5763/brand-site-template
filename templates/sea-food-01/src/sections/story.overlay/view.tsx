"use client";

import { useEffect, useRef } from "react";
import { SiteContainer } from "@/components/shared/site-container";
import { TextLink } from "@/components/shared/action-link";
import { Section } from "@/components/shared/section";
import { Image } from "@/components/ui/Image";
import type { ResolvedMedia } from "@/site-schema/runtime/resolve-media";
import type { ResolvedAction } from "@/site-schema/runtime/resolve-link";

export type StoryOverlayProps = {
  id: string;
  title: string;
  paragraphs: string[];
  action: ResolvedAction;
  image: ResolvedMedia;
  detailImage: ResolvedMedia;
};

/** Clamp the scroll progress into 0..1 so the parallax never runs past its range. */
function clamp01(value: number) {
  if (value < 0) return 0;
  if (value > 1) return 1;
  return value;
}

export default function StoryOverlayView({
  id,
  title,
  paragraphs,
  action,
  image,
  detailImage,
}: StoryOverlayProps) {
  const headingId = `${id}-heading`;
  const frameRef = useRef<HTMLDivElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const frame = frameRef.current;
    const layer = layerRef.current;
    if (!frame || !layer) return;

    // Reduced motion: no listeners and no transform, so the photograph stays as the
    // statically centred crop produced by the -40% / 180% layer box.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frameId = 0;

    const update = () => {
      frameId = 0;
      const rect = frame.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      // 0 when the section top is at the bottom edge of the window, 1 when it has
      // travelled completely past the top. The photograph travels ±0.35 of the section
      // height, which stays inside the 40% overscan of its layer, so no background edge
      // can ever show while the section is on screen.
      const progress = clamp01((viewportHeight - rect.top) / (viewportHeight + rect.height));
      const shift = (progress - 0.5) * 0.7 * rect.height;
      layer.style.transform = `translate3d(0, ${Math.round(shift)}px, 0)`;
    };

    const schedule = () => {
      if (frameId !== 0) return;
      frameId = window.requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frameId !== 0) window.cancelAnimationFrame(frameId);
      layer.style.transform = "";
    };
  }, []);

  return (
    <Section
      id={id}
      aria-labelledby={headingId}
      spacing="none"
      container="none"
      className="relative isolate overflow-hidden bg-primary"
    >
      {/* Measuring frame: it matches the section box and clips the taller layer. */}
      <div ref={frameRef} className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          ref={layerRef}
          className="absolute left-0 top-[-40%] h-[180%] w-full will-change-transform"
        >
          <Image
            media={image}
            loading="lazy"
            className="pointer-events-auto size-full object-cover"
          />
        </div>
      </div>

      <div className="pointer-events-none relative flex min-h-[100svh] items-end pb-6 pt-20 tablet:pb-8 desktop:pb-12">
        <SiteContainer className="w-full">
          <div className="grid-site">
            <article className="pointer-events-auto col-span-4 max-h-[calc(100svh-104px)] overflow-y-auto bg-background p-6 tablet:col-span-6 tablet:max-h-[calc(100svh-112px)] tablet:p-8 desktop:col-span-6 desktop:max-h-[calc(100svh-128px)] desktop:p-10">
              <div className="ml-auto w-[42%] max-w-[188px] overflow-hidden">
                <Image
                  media={detailImage}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>

              <h2 id={headingId} className="t-section-title mt-5 text-primary tablet:mt-6">
                {title}
              </h2>

              {paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="mt-3 max-w-[46ch] font-body text-[16px] leading-[1.6] text-foreground"
                >
                  {paragraph}
                </p>
              ))}

              <TextLink href={action.href} label={action.label} className="mt-5" />
            </article>
          </div>
        </SiteContainer>
      </div>
    </Section>
  );
}
