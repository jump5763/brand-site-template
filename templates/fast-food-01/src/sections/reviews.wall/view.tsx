import { Section } from "@/components/shared/section";
import { SiteContainer } from "@/components/shared/site-container";

export type Review = { quote: string; author: string; meta: string };

export type ReviewsWallProps = {
  id: string;
  title: string;
  intro?: string;
  note?: string;
  reviews: Review[];
};

export default function ReviewsWallView({
  id,
  title,
  intro,
  note,
  reviews,
}: ReviewsWallProps) {
  const headingId = `${id}-heading`;

  return (
    <Section
      id={id}
      aria-labelledby={headingId}
      spacing="none"
      container="none"
      className="bg-background text-foreground"
    >
      <SiteContainer className="py-[80px] tablet:py-[80px] desktop:py-[96px]">
        <div className="mx-auto max-w-[720px] text-center">
          <h2 id={headingId} className="type-h2 text-primary">
            {title}
          </h2>
          {intro ? (
            <p className="type-lead mt-[16px] text-muted-foreground">{intro}</p>
          ) : null}
          {note ? (
            <p className="type-small mt-[16px] text-muted-foreground">{note}</p>
          ) : null}
        </div>

        <ul className="mt-[48px] grid grid-cols-1 gap-[16px] tablet:grid-cols-2 desktop:grid-cols-3 desktop:gap-[24px]">
          {reviews.map((review, index) => (
            <li key={`${review.author}-${index}`}>
              <figure className="flex h-full flex-col justify-between gap-[24px] rounded-[16px] border border-border bg-card p-[24px] text-foreground desktop:p-[32px]">
                <blockquote className="type-body">{review.quote}</blockquote>
                <figcaption className="type-small">
                  <cite className="not-italic font-medium text-primary">
                    {review.author}
                  </cite>
                  <span className="mt-[4px] block text-muted-foreground">
                    {review.meta}
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </SiteContainer>
    </Section>
  );
}
