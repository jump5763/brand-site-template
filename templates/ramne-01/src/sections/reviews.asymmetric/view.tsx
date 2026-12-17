import { MonoLabel } from "@/components/shared/mono-label";
import { Section } from "@/components/shared/section";

export type ReviewsProps = {
  id: string;
  title: string[];
  intro: string;
  items: { attribution: string; quote: string }[];
};

export default function ReviewsView({ id, title, intro, items }: ReviewsProps) {
  const headingId = `${id}-heading`;

  return (
    <Section
      id={id}
      aria-labelledby={headingId}
      spacing="spacious"
      className="bg-background"
    >
      <div className="grid gap-8 desktop:grid-cols-[0.8fr_1.2fr] desktop:gap-x-6">
        <div>
          <h2
            id={headingId}
            className="t-h2 max-w-[15ch]"
          >
            {title.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h2>
          <p className="mt-6 max-w-[34ch] t-body-lg text-muted-foreground">
            {intro}
          </p>
        </div>

        <div>
          <ul className="grid gap-x-3 gap-y-12 tablet:grid-cols-2 tablet:gap-x-4 desktop:gap-x-6">
            {items.map((item) => (
              <li key={item.attribution}>
                <figure className="border-t border-border pt-5">
                  <MonoLabel className="block text-primary">
                    {item.attribution}
                  </MonoLabel>
                  <blockquote className="mt-4 t-body-lg text-foreground/85">
                    “{item.quote}”
                  </blockquote>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
