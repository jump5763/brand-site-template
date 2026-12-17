import { BurgerGlyph } from "@/components/shared/burger-glyph";
import { SiteContainer } from "@/components/shared/site-container";
import { PillButton } from "@/components/shared/pill-button";
import { Image } from "@/components/ui/Image";
import type { BoundImageMedia } from "@/components/ui/Image";

export type HeroSplitProps = {
  id: string;
  headline: string;
  description: string;
  action: { label: string; href: string };
  image: BoundImageMedia;
  stripPhrase: string;
  stripNote?: string;
};

const sloganRepeats = 3;

export default function HeroSplitView({
  id,
  headline,
  description,
  action,
  image,
  stripPhrase,
  stripNote,
}: HeroSplitProps) {
  const slogans = stripNote ? [stripPhrase, stripNote] : [stripPhrase];
  const marqueeItems = Array.from({ length: slogans.length * sloganRepeats }, (_, index) => slogans[index % slogans.length]);

  // The headline is written as sentences; each one takes its own line so the
  // display type always stacks in two rows instead of reflowing by luck.
  const headlineLines = headline
    .split(". ")
    .map((line, index, lines) => (index < lines.length - 1 ? `${line}.` : line))
    .filter((line) => line.trim().length > 0);

  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="bg-background">
      <div className="bg-accent text-accent-foreground" data-header-tone="dark">
        <SiteContainer className="pb-[48px] pt-[96px] desktop:pb-[64px] desktop:pt-[120px]">
          <div className="grid-site items-end gap-y-[24px]">
            <h1
              id={`${id}-heading`}
              className="type-display col-span-4 animate-rise tablet:col-span-8 desktop:col-span-7"
            >
              {headlineLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h1>
            <div className="col-span-4 flex flex-col items-start gap-[24px] tablet:col-span-8 desktop:col-span-4 desktop:col-start-9">
              <p className="type-lead max-w-[44ch] text-accent-foreground/90">
                {description}
              </p>
              <PillButton href={action.href} variant="light">
                {action.label}
              </PillButton>
            </div>
          </div>
        </SiteContainer>
      </div>

      <div className="bg-accent p-[16px]">
        <Image
          media={image}
          className="aspect-[16/9] w-full rounded-[16px] object-cover"
        />
      </div>

      <div className="h-[80px] overflow-hidden bg-secondary text-primary">
        <p className="sr-only">
          {stripNote ? `${stripPhrase}. ${stripNote}.` : stripPhrase}
        </p>
        <div
          aria-hidden="true"
          className="flex h-full w-max animate-marquee-reverse items-center motion-reduce:animate-none"
        >
          {[0, 1].map((copyIndex) => (
            <div key={copyIndex} className="flex shrink-0 items-center">
              {marqueeItems.map((slogan, index) => (
                <span key={index} className="flex shrink-0 items-center">
                  <span className="type-h3 whitespace-nowrap font-heading uppercase leading-none tracking-[0.04em]">
                    {slogan}
                  </span>
                  <BurgerGlyph className="mx-[24px] size-[24px] shrink-0 desktop:size-[32px]" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
