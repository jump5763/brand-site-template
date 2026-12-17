import { Section } from "@/components/shared/section";
import { MediaFrame } from "@/components/shared/media-frame";
import { SiteContainer } from "@/components/shared/site-container";
import type { BoundImageMedia } from "@/components/ui/Image";
import { cn } from "@/lib/utils";

type FrameSize = "portrait" | "square" | "landscape" | "panorama";

export type HeroMarqueeProps = {
  id: string;
  eyebrow?: string;
  intro: string;
  items: { media: BoundImageMedia; size: FrameSize }[];
};

// Each frame sets its own height and lets the aspect ratio derive the width,
// so the strip keeps the uneven, hand-hung rhythm of the reference layout.
const frameClasses: Record<FrameSize, string> = {
  portrait: "h-[200px] tablet:h-[300px] desktop:h-[400px] aspect-[3/4]",
  square: "h-[170px] tablet:h-[260px] desktop:h-[350px] aspect-square",
  landscape: "h-[150px] tablet:h-[230px] desktop:h-[300px] aspect-[4/3]",
  panorama: "h-[120px] tablet:h-[170px] desktop:h-[240px] aspect-[16/9]",
};

export default function HeroMarqueeView({
  id,
  eyebrow,
  intro,
  items,
}: HeroMarqueeProps) {
  const headingId = `${id}-heading`;

  return (
    <Section
      id={id}
      aria-labelledby={headingId}
      spacing="none"
      container="none"
      className="overflow-hidden bg-background pb-20 desktop:pb-24"
    >
      <SiteContainer className="pt-20 text-center desktop:pt-24">
        {eyebrow ? <p className="t-eyebrow text-primary">{eyebrow}</p> : null}
        <h1
          id={headingId}
          className="mx-auto mt-6 max-w-[46ch] text-balance t-body-lg tablet:mt-8"
        >
          {intro}
        </h1>
      </SiteContainer>

      <div className="mt-12 overflow-hidden tablet:mt-16 desktop:mt-24">
        {/* Two identical rows travel together, so one -50% translation lands
            exactly where the second copy starts and the drift never jumps.
            It pauses on hover and holds still when motion is reduced. */}
        <div className="flex w-max items-center will-change-transform motion-safe:animate-marquee-slow hover:[animation-play-state:paused] motion-reduce:animate-none">
          {[0, 1].map((copy) => (
            <ul
              key={copy}
              aria-hidden={copy === 1 ? true : undefined}
              className="flex items-center"
            >
              {items.map((item, index) => (
                <li
                  key={`${copy}-${item.size}-${index}`}
                  className="shrink-0 pr-3 tablet:pr-4 desktop:pr-6"
                >
                  <MediaFrame
                    media={
                      copy === 0 ? item.media : { ...item.media, alt: "" }
                    }
                    eager={copy === 0 && index < 3}
                    className={cn(frameClasses[item.size])}
                  />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </Section>
  );
}
