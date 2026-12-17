import { ActionLink } from "@/components/shared/action-link";
import { Section } from "@/components/shared/section";
import { SiteContainer } from "@/components/shared/site-container";
import { Image } from "@/components/ui/Image";
import type { ResolvedMedia } from "@/site-schema/runtime/resolve-media";
import type { ResolvedAction } from "@/site-schema/runtime/resolve-link";

export type HeroPosterProps = {
  id: string;
  headline: string[];
  brandName: string;
  brandTagline: string;
  description: string;
  action: ResolvedAction;
  image: ResolvedMedia;
  mark: ResolvedMedia;
};

export default function HeroPosterView({
  id,
  headline,
  brandName,
  brandTagline,
  description,
  action,
  image,
  mark,
}: HeroPosterProps) {
  const headingId = `${id}-heading`;

  return (
    <Section id={id} aria-labelledby={headingId} spacing="none" container="none">
      <div className="relative isolate bg-primary">
        <Image
          media={image}
          loading="eager"
          fetchPriority="high"
          className="absolute inset-0 size-full object-cover"
        />

        <SiteContainer className="pointer-events-none">
          <div className="relative flex min-h-[calc(100svh-56px)] items-end justify-center pb-6 pt-16 tablet:min-h-[calc(100svh-72px)] tablet:pb-10 tablet:pt-20 desktop:items-center desktop:py-16">
            <div className="pointer-events-auto w-full max-w-[684px] bg-background px-6 pb-8 pt-7 tablet:px-10 tablet:pb-12 tablet:pt-10 desktop:px-12 desktop:pb-12 desktop:pt-12">
              <div className="flex flex-col gap-4 tablet:flex-row tablet:items-start tablet:justify-between tablet:gap-5">
                <h1
                  id={headingId}
                  className="t-page-title uppercase text-primary"
                >
                  {headline.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </h1>
                <p className="shrink-0 text-right">
                  <span className="block font-heading text-[18px] leading-[1.6] text-primary">
                    {brandName}
                  </span>
                  <span className="mt-1 block font-body text-[12px] uppercase leading-[1.5] tracking-[0.16em] text-muted-foreground">
                    {brandTagline}
                  </span>
                </p>
              </div>

              <Image
                media={mark}
                aria-hidden="true"
                className="mx-auto my-5 size-[128px] animate-float object-contain motion-reduce:animate-none tablet:my-6 tablet:size-[152px] desktop:my-6 desktop:size-[176px] wide:size-[200px]"
              />

              <p className="mx-auto max-w-[36ch] text-center font-body text-[18px] leading-[1.6] text-foreground">
                {description}
              </p>

              <div className="mt-6 flex justify-center">
                <ActionLink href={action.href} label={action.label} />
              </div>
            </div>
          </div>
        </SiteContainer>
      </div>
    </Section>
  );
}
