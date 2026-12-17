import { Section } from "@/components/shared/section";
import { Image } from "@/components/ui/Image";
import type { ResolvedMedia } from "@/site-schema/runtime/resolve-media";

export type OpeningProps = {
  id: string;
  emblem: ResolvedMedia;
  title: string;
  intro: string;
};

export default function OpeningView({ id, emblem, title, intro }: OpeningProps) {
  const headingId = `${id}-heading`;
  return (
    <Section
      id={id}
      aria-labelledby={headingId}
      spacing="none"
      className="flex min-h-[62svh] items-center justify-center py-20 tablet:min-h-[70svh] tablet:py-24 desktop:min-h-[80svh] desktop:py-40"
    >
      <div className="mx-auto flex w-full max-w-[720px] flex-col items-center text-center">
        <Image
          media={emblem}
          loading="eager"
          className="h-auto w-14 object-contain tablet:w-16 desktop:w-20"
        />
        <h1
          id={headingId}
          className="t-page-title mt-8 text-primary desktop:mt-10"
        >
          {title}
        </h1>
        <p className="mt-5 max-w-[52ch] font-body text-[18px] leading-[1.6] text-foreground desktop:mt-6">
          {intro}
        </p>
      </div>
    </Section>
  );
}
