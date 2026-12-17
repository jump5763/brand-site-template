import { ArrowLink } from "@/components/shared/arrow-link";
import { MediaFrame } from "@/components/shared/media-frame";
import { Section } from "@/components/shared/section";
import type { BoundImageMedia } from "@/components/ui/Image";

export type FeatureSplitProps = {
  id: string;
  title: string[];
  body: string;
  action: { label: string; href: string };
  image: BoundImageMedia;
};

export default function FeatureSplitView({
  id,
  title,
  body,
  action,
  image,
}: FeatureSplitProps) {
  const headingId = `${id}-heading`;

  return (
    <Section
      id={id}
      aria-labelledby={headingId}
      spacing="none"
      container="none"
      className="bg-background"
    >
      <div className="grid desktop:grid-cols-[40%_60%]">
        <div className="flex flex-col items-center justify-center bg-primary px-6 py-20 text-center text-primary-foreground tablet:px-10 desktop:min-h-[600px] desktop:px-12 desktop:py-24">
          <h2
            id={headingId}
            className="t-h2 max-w-[16ch]"
          >
            {title.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h2>
          <p className="mt-6 max-w-[36ch] t-body-lg text-primary-foreground/85">
            {body}
          </p>
          <ArrowLink href={action.href} tone="paper" className="mt-7">
            {action.label}
          </ArrowLink>
        </div>

        <MediaFrame
          media={image}
          className="min-h-[320px] tablet:min-h-[420px] desktop:min-h-[600px]"
        />
      </div>
    </Section>
  );
}
