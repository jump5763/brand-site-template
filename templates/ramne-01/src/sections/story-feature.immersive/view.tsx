import { ArrowLink } from "@/components/shared/arrow-link";
import { Section } from "@/components/shared/section";
import { Image, type BoundImageMedia } from "@/components/ui/Image";

export type StoryFeatureProps = {
  id: string;
  title: string[];
  image: BoundImageMedia;
  video?: { src: string; credit?: string };
  body: string;
  action: { label: string; href: string };
};

export default function StoryFeatureView({
  id,
  title,
  image,
  video,
  body,
  action,
}: StoryFeatureProps) {
  const headingId = `${id}-heading`;

  return (
    <Section
      id={id}
      aria-labelledby={headingId}
      spacing="none"
      container="none"
      className="relative isolate overflow-hidden bg-foreground"
    >
      {/* The photograph is both the video's backdrop while it loads and the
          still frame shown when motion is reduced. */}
      <Image
        media={image}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 size-full object-cover object-center mobile-xs:object-[50%_62%]"
      />
      {video ? (
        <video
          aria-hidden="true"
          tabIndex={-1}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="absolute inset-0 size-full object-cover object-center motion-reduce:hidden"
        >
          <source src={video.src} />
        </video>
      ) : null}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/55 to-black/70"
      />

      <div className="container-site relative flex min-h-[520px] flex-col items-center justify-center py-20 text-center tablet:min-h-[600px] tablet:py-24 desktop:min-h-[800px] desktop:py-[120px]">
        <h2
          id={headingId}
          className="t-h2 max-w-[26ch] text-background"
        >
          {title.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h2>
        <p className="mt-6 max-w-[52ch] t-body-lg text-background/80">
          {body}
        </p>
        <ArrowLink href={action.href} tone="paper" className="mt-8">
          {action.label}
        </ArrowLink>
      </div>

      {video?.credit ? (
        <p className="container-site relative pb-6 text-right t-caption text-soft-inverse">
          {video.credit}
        </p>
      ) : null}
    </Section>
  );
}
