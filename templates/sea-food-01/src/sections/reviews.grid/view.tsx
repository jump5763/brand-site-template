import { Section } from "@/components/shared/section";

export type ReviewsProps = {
  id: string;
  title: string;
  intro: string;
  note: string;
  items: { quote: string; attribution: string }[];
};

export default function ReviewsView({ id, title, intro, note, items }: ReviewsProps) {
  const headingId = `${id}-heading`;
  return (
    <Section id={id} aria-labelledby={headingId}>
      <div className="grid-site gap-y-10">
        <div className="col-span-4 tablet:col-span-3 desktop:col-span-4">
          <h2 id={headingId} className="t-section-title max-w-[14ch] text-primary">
            {title}
          </h2>
          <p className="mt-4 max-w-[34ch] font-body text-[18px] leading-[1.6] text-foreground">
            {intro}
          </p>
          <p className="mt-4 max-w-[34ch] font-body text-[12px] leading-[1.5] text-foreground">
            {note}
          </p>
        </div>
        <div className="col-span-4 grid gap-4 tablet:col-span-5 tablet:grid-cols-2 desktop:col-span-8 desktop:col-start-5 desktop:gap-6">
          {items.map((review) => (
            <figure
              key={review.quote}
              className="flex h-full flex-col justify-between rounded-lg bg-secondary p-6 desktop:p-7"
            >
              <blockquote className="t-quote text-foreground">
                &ldquo;{review.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 font-body text-[12px] leading-[1.5] text-primary">
                {review.attribution}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </Section>
  );
}
