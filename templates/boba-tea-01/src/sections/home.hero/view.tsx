import type { BoundImageMedia } from "@/components/ui/Image";
import { Image } from "@/components/ui/Image";
import { CapsuleLink } from "@/components/shared/capsule-link";
import { SiteContainer } from "@/components/shared/site-container";

export type HomeHeroProps = {
  id: string;
  headlineLines: string[];
  description: string;
  media: BoundImageMedia;
  action: { label: string; href: string };
};

export default function HomeHeroView({
  id,
  headlineLines,
  description,
  media,
  action,
}: HomeHeroProps) {
  return (
    <section
      id={id}
      data-nav-overlay=""
      className="relative isolate overflow-hidden bg-primary text-primary-foreground"
    >
      <Image
        media={media}
        loading="eager"
        fetchPriority="high"
        className="absolute inset-0 size-full object-cover object-top"
      />
      {/* A light neutral scrim: it takes the edge off a bright photograph
          without tinting it, and keeps ivory copy legible. It stays click-through
          so the photograph underneath remains selectable. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-black/20" />
      <SiteContainer className="pointer-events-none relative flex min-h-[var(--hero-fill-height)] flex-col justify-end pb-[var(--section-space-y)] pt-[calc(var(--nav-offset)_+_var(--section-space-y))]">
        {/* Only the copy itself takes pointer events, so every other part of the
            hero surface stays clickable as the photograph underneath. */}
        <div className="pointer-events-none grid gap-10 desktop:grid-cols-10 desktop:items-end desktop:gap-8">
          <div className="desktop:col-span-7">
            <h1 className="pointer-events-auto t-display text-background">
              {headlineLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h1>
          </div>

          <div className="desktop:col-span-3 desktop:pb-3">
            <p className="pointer-events-auto t-lead text-background/90">{description}</p>
            <div className="pointer-events-auto mt-8">
              <CapsuleLink href={action.href} showArrow className="focus-visible:outline-background">
                {action.label}
              </CapsuleLink>
            </div>
          </div>
        </div>
      </SiteContainer>
    </section>
  );
}
