import { Quote } from "lucide-react";
import { Section } from "@/components/shared/section";

export type HomeReviewsProps = {
  id: string;
  title: string;
  description?: string;
  reviews: {
    quote: string;
    author: string;
    detail?: string;
  }[];
};

export default function HomeReviewsView({
  id,
  title,
  description,
  reviews,
}: HomeReviewsProps) {
  return (
    <Section id={id} container="none" className="bg-muted">
      <div className="container-site">
        <div className="flex flex-col gap-6 tablet:flex-row tablet:items-end tablet:justify-between tablet:gap-12">
          <h2 className="t-h2 max-w-[20ch] text-foreground">{title}</h2>
          {description ? (
            <p className="reading-measure t-body text-muted-foreground tablet:max-w-[46ch] tablet:text-right">
              {description}
            </p>
          ) : null}
        </div>

        <ul className="mt-12 grid gap-6 tablet:grid-cols-2 desktop:mt-16 desktop:grid-cols-3 desktop:gap-8">
          {reviews.map((review) => (
            <li key={`${review.author}-${review.quote.slice(0, 12)}`}>
              <div className="flex h-full flex-col rounded-card bg-primary p-6 text-primary-foreground">
                <Quote
                  aria-hidden="true"
                  strokeWidth={1.5}
                  className="size-6 text-primary-foreground/50"
                />
                <p className="t-body mt-4 flex-1">
                  “{review.quote}”
                </p>
                <div className="mt-6 border-t border-primary-foreground/20 pt-4">
                  <p className="t-body font-medium">
                    {review.author}
                  </p>
                  {review.detail ? (
                    <p className="t-body-sm mt-1 text-primary-foreground/70">
                      {review.detail}
                    </p>
                  ) : null}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
