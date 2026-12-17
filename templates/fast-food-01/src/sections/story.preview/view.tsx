import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Section } from "@/components/shared/section";
import type { BoundImageMedia } from "@/components/ui/Image";

import ParallaxImage from "./parallax-image";

export type StoryPreviewProps = {
  id: string;
  title: string;
  description: string;
  action: { label: string; href: string };
  image: BoundImageMedia;
};

export default function StoryPreviewView({
  id,
  title,
  description,
  action,
  image,
}: StoryPreviewProps) {
  const headingId = `${id}-heading`;

  return (
    <Section
      id={id}
      aria-labelledby={headingId}
      spacing="none"
      container="none"
      className="overflow-hidden bg-accent text-accent-foreground"
    >
      {/* Full-bleed editorial band: the brick-red panel holds the left 60% and
          the photograph takes the right 40%, where it drifts on scroll. */}
      <div
        className="desktop:grid desktop:grid-cols-[3fr_2fr] desktop:items-stretch"
        data-header-tone="dark"
      >
        {/* The copy keeps to the centred site grid even where the band runs
            full-bleed, so the heading lines up with every other section. */}
        <div className="flex flex-col justify-between gap-[48px] px-[var(--site-gutter-x)] py-[96px] desktop:min-h-[100dvh] desktop:py-[120px] desktop:pl-[max(var(--site-gutter-x),calc((100vw_-_var(--site-max-width))_/_2))]">
          <div className="prose-measure">
            <h2 id={headingId} className="type-h2">
              {title}
            </h2>
            <p className="type-lead mt-[24px] max-w-[44ch] text-accent-foreground/90">
              {description}
            </p>
          </div>

          <Link
            href={action.href}
            className="group inline-flex min-h-[44px] w-fit items-center gap-[8px] type-body font-medium underline decoration-[1.5px] underline-offset-[6px] transition-colors duration-200 hover:decoration-2"
          >
            {action.label}
            <ArrowRight
              className="size-[16px] transition-transform duration-200 group-hover:translate-x-[4px]"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </Link>
        </div>

        <ParallaxImage
          media={image}
          className="h-[280px] w-full tablet:h-[420px] desktop:h-full desktop:min-h-[100dvh]"
        />
      </div>
    </Section>
  );
}
