import { ActionLink } from "@/components/shared/action-link";
import { Section } from "@/components/shared/section";
import { Image } from "@/components/ui/Image";
import type { ResolvedMedia } from "@/site-schema/runtime/resolve-media";
import type { ResolvedAction } from "@/site-schema/runtime/resolve-link";

export type HeroProps = {
  id: string;
  eyebrow?: string;
  title: string;
  description: string;
  actions: ResolvedAction[];
  primaryImage: ResolvedMedia;
  secondaryImage: ResolvedMedia;
};

const frameHeight =
  "h-[260px] tablet:h-[400px] desktop:h-[520px] wide:h-[560px]";

export default function HeroView({
  id,
  eyebrow,
  title,
  description,
  actions,
  primaryImage,
  secondaryImage,
}: HeroProps) {
  const headingId = `${id}-heading`;
  return (
    <Section
      id={id}
      aria-labelledby={headingId}
      spacing="none"
      className="page-top"
    >
      <div className="grid-site">
        <div className="col-span-4 tablet:col-span-8 desktop:col-span-10">
          {eyebrow ? <p className="t-eyebrow mb-4 text-primary">{eyebrow}</p> : null}
          <h1 id={headingId} className="t-display max-w-[22ch] text-primary">
            {title}
          </h1>
        </div>
        <div className="col-span-4 mt-6 flex flex-col gap-6 tablet:col-span-6 desktop:col-span-5 desktop:mt-8">
          <p className="max-w-[44ch] font-body text-[18px] leading-[1.6] text-foreground">
            {description}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            {actions.map((action, index) => (
              <ActionLink
                key={`${action.label}-${action.href}`}
                href={action.href}
                label={action.label}
                variant={index === 0 ? "solid" : "outline"}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="grid-site mt-10 tablet:mt-14 desktop:mt-16">
        {/* One full-width cell so the paired photographs butt together with no gutter. */}
        <div className={`col-span-4 tablet:col-span-8 desktop:col-span-12 ${frameHeight}`}>
          <div className="flex h-full">
            <div className="w-1/2 tablet:w-[62.5%] desktop:w-2/3">
              <Image
                media={primaryImage}
                className="h-full w-full object-cover"
                loading="eager"
                fetchPriority="high"
              />
            </div>
            <div className="w-1/2 tablet:w-[37.5%] desktop:w-1/3">
              <Image
                media={secondaryImage}
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
