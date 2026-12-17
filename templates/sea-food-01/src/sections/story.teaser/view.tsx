import { Section } from "@/components/shared/section";
import { TextLink } from "@/components/shared/action-link";
import { Image } from "@/components/ui/Image";
import type { ResolvedMedia } from "@/site-schema/runtime/resolve-media";
import type { ResolvedAction } from "@/site-schema/runtime/resolve-link";

export type TeaserProps = {
  id: string;
  title: string;
  intro: string;
  action: ResolvedAction;
  image: ResolvedMedia;
  caption?: string;
};

export default function TeaserView({ id, title, intro, action, image, caption }: TeaserProps) {
  const headingId = `${id}-heading`;
  return (
    <Section
      id={id}
      aria-labelledby={headingId}
      spacing="spacious"
      className="bg-secondary"
    >
      <div className="grid-site gap-y-10">
        <div className="col-span-4 tablet:col-span-5 desktop:col-span-6">
          <h2 id={headingId} className="t-section-title max-w-[18ch] text-primary">
            {title}
          </h2>
          <p className="mt-5 max-w-[42ch] font-body text-[18px] leading-[1.6] text-foreground">
            {intro}
          </p>
          <TextLink href={action.href} label={action.label} className="mt-6" />
        </div>
        <div className="col-span-4 self-end tablet:col-span-3 tablet:col-start-6 desktop:col-span-4 desktop:col-start-9">
          <div className="aspect-square overflow-hidden bg-muted">
            <Image media={image} loading="lazy" className="h-full w-full object-cover" />
          </div>
          {caption ? (
            <p className="mt-3 font-body text-[12px] leading-[1.5] text-foreground">{caption}</p>
          ) : null}
        </div>
      </div>
    </Section>
  );
}
