import { Section } from "@/components/shared/section";
import { SiteContainer } from "@/components/shared/site-container";

export type StripReview = {
  quote: string;
  attribution: string;
  branch?: string;
};

export type StripProps = {
  id: string;
  title: string;
  note: string;
  items: StripReview[];
};

const stripRepeats = 3;

export default function StripView({ id, title, note, items }: StripProps) {
  const headingId = `${id}-heading`;

  return (
    <Section
      id={id}
      aria-labelledby={headingId}
      spacing="spacious"
      container="none"
      className="bg-secondary"
    >
      <h2 id={headingId} className="sr-only">
        {title}
      </h2>

      {/* Two identical halves let the loop travel rightwards and rejoin without a seam. */}
      <div aria-hidden="true" className="overflow-hidden py-5 tablet:py-6">
        <div className="flex w-max animate-marquee-right motion-reduce:animate-none">
          {[0, 1].map((half) => (
            <div key={half} className="flex shrink-0 items-center">
              {Array.from({ length: stripRepeats }, (_, index) => (
                <span
                  key={index}
                  className="flex items-center pr-6 tablet:pr-10"
                >
                  <span className="whitespace-nowrap font-heading text-[44px] uppercase leading-none tracking-[-0.01em] text-primary tablet:text-[68px] desktop:text-[88px]">
                    {title}
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <SiteContainer>
        <div className="mt-10 grid gap-4 tablet:mt-12 tablet:grid-cols-2 tablet:gap-5 desktop:grid-cols-3 desktop:gap-6">
          {items.map((review) => (
            <figure
              key={review.quote}
              className="flex h-full flex-col justify-between border border-primary/15 bg-background p-6 desktop:p-8"
            >
              <blockquote className="t-quote text-foreground">
                &ldquo;{review.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 font-body text-[12px] leading-[1.5] text-muted-foreground">
                <span className="block font-medium text-primary">{review.attribution}</span>
                {review.branch ? <span className="block">{review.branch}</span> : null}
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-8 max-w-[70ch] font-body text-[12px] leading-[1.5] text-muted-foreground">
          {note}
        </p>
      </SiteContainer>
    </Section>
  );
}
