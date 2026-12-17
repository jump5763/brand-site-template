import { Section } from "@/components/shared/section";
import { Image } from "@/components/ui/Image";
import type { ResolvedMedia } from "@/site-schema/runtime/resolve-media";

export type TimelineEntry = {
  id: string;
  label: string;
  title: string;
  description: string;
};

export type TimelineProps = {
  id: string;
  title: string;
  intro: string;
  image?: ResolvedMedia;
  caption?: string;
  entries: readonly TimelineEntry[];
};

export default function TimelineView({ id, title, intro, image, caption, entries }: TimelineProps) {
  const headingId = `${id}-heading`;

  return (
    <Section id={id} aria-labelledby={headingId}>
      <div className="grid-site gap-y-10">
        <div className="col-span-4 tablet:col-span-8 desktop:col-span-4">
          <div className="desktop:sticky desktop:top-28">
            <h2 id={headingId} className="t-section-title max-w-[16ch] text-primary">
              {title}
            </h2>
            <p className="mt-4 max-w-[38ch] font-body text-[18px] leading-[1.6] text-foreground">
              {intro}
            </p>
            {image ? (
              <figure className="mt-8">
                <div className="aspect-[4/3] overflow-hidden bg-muted desktop:aspect-[4/5]">
                  <Image media={image} loading="lazy" className="h-full w-full object-cover" />
                </div>
                {caption ? (
                  <figcaption className="mt-3 font-body text-[12px] leading-[1.5] text-muted-foreground">
                    {caption}
                  </figcaption>
                ) : null}
              </figure>
            ) : null}
          </div>
        </div>

        <ol className="col-span-4 border-t border-primary/25 tablet:col-span-8 desktop:col-span-7 desktop:col-start-6">
          {entries.map((entry) => (
            <li key={entry.id} className="border-b border-primary/25 py-6 tablet:py-8">
              <div className="tablet:grid tablet:grid-cols-[88px_minmax(0,1fr)] tablet:gap-8">
                <p className="t-eyebrow text-primary">{entry.label}</p>
                <div className="mt-2 tablet:mt-0">
                  <h3 className="t-card-title text-primary">{entry.title}</h3>
                  <p className="mt-2 max-w-[52ch] font-body text-[16px] leading-[1.6] text-foreground">
                    {entry.description}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
