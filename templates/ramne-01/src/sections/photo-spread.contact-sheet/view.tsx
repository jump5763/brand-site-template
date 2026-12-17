import { MediaFrame } from "@/components/shared/media-frame";
import { Section } from "@/components/shared/section";
import type { BoundImageMedia } from "@/components/ui/Image";
import { cn } from "@/lib/utils";

type PhotoSize = "wide" | "small" | "portrait" | "close" | "detail";

export type PhotoSpreadProps = {
  id: string;
  title: string[];
  intro?: string;
  items: {
    number: string;
    media: BoundImageMedia;
    caption?: string;
    size: PhotoSize;
  }[];
};

const sizeClasses: Record<PhotoSize, string> = {
  wide: "aspect-[4/3]",
  small: "aspect-square",
  portrait: "aspect-[3/4]",
  close: "aspect-[4/5]",
  detail: "aspect-[4/5]",
};

export default function PhotoSpreadView({
  id,
  title,
  intro,
  items,
}: PhotoSpreadProps) {
  const headingId = `${id}-heading`;

  return (
    <Section
      id={id}
      aria-labelledby={headingId}
      spacing="spacious"
      className="bg-background"
    >
      <div className="grid gap-6 tablet:grid-cols-[1fr_auto] tablet:items-end tablet:gap-x-4">
        <h2
          id={headingId}
          className="t-h2 max-w-[22ch]"
        >
          {title.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h2>
        {intro ? (
          <p className="max-w-[34ch] t-body-lg text-muted-foreground tablet:text-right">
            {intro}
          </p>
        ) : null}
      </div>

      <ul className="mt-10 grid grid-cols-2 items-end gap-x-3 gap-y-8 tablet:grid-cols-5 tablet:gap-x-4 desktop:gap-x-6">
        {items.map((item) => (
          <li key={item.number}>
            <figure>
              <MediaFrame
                media={item.media}
                className={cn(sizeClasses[item.size])}
              />
              <figcaption className="mt-2.5 flex min-h-[2.8em] items-baseline gap-2.5">
                <span className="t-eyebrow text-primary">
                  {item.number}
                </span>
                {item.caption ? (
                  <span className="t-eyebrow text-soft">
                    {item.caption}
                  </span>
                ) : null}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </Section>
  );
}
