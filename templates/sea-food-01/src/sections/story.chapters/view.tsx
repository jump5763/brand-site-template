"use client";

import { useEffect, useRef } from "react";
import { Section } from "@/components/shared/section";
import { Image } from "@/components/ui/Image";
import type { ResolvedMedia } from "@/site-schema/runtime/resolve-media";

export type StoryChapter = {
  title: string;
  paragraph: string;
};

export type ChaptersProps = {
  id: string;
  label: string;
  lead: string;
  image: ResolvedMedia;
  chapters: StoryChapter[];
};

/** Clamp the scroll progress into 0..1 so the parallax never runs past its range. */
function clamp01(value: number) {
  if (value < 0) return 0;
  if (value > 1) return 1;
  return value;
}

export default function ChaptersView({ id, label, lead, image, chapters }: ChaptersProps) {
  const leadId = `${id}-lead`;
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
      aria-labelledby={leadId}
      spacing="none"
      container="none"
      className="relative isolate overflow-hidden"
    >
      {/* Measuring frame: it matches the section box and clips the taller layer. */}
      <div ref={frameRef} className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          ref={layerRef}
          className="absolute left-0 top-[-40%] h-[180%] w-full will-change-transform"
        >
          <Image media={image} loading="lazy" className="size-full object-cover" />
        </div>
      </div>

      <div className="relative px-4 py-12 tablet:px-8 tablet:py-16 desktop:px-16 desktop:py-24">
        <div className="mx-auto w-full max-w-[1200px] bg-background px-6 py-8 tablet:px-8 tablet:py-10 desktop:w-[68%] desktop:px-16 desktop:py-16">
          <p className="t-eyebrow text-center text-primary">{label}</p>
          <h2
            id={leadId}
            className="t-subsection-title mx-auto mt-4 max-w-[600px] text-center text-foreground tablet:max-w-[680px] desktop:mt-6 desktop:max-w-[760px]"
          >
            {lead}
          </h2>
          <ol className="mt-12 list-none p-0 desktop:mt-16">
            {chapters.map((chapter) => (
              <li
                key={chapter.title}
                className="grid gap-3 border-t border-border py-8 first:border-t-0 tablet:grid-cols-2 tablet:items-start tablet:gap-8 tablet:py-10 desktop:gap-12 desktop:py-12"
              >
                <h3 className="t-card-title text-primary">{chapter.title}</h3>
                <p className="max-w-[52ch] font-body text-[16px] leading-[1.6] text-foreground">
                  {chapter.paragraph}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}
