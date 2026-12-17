import { ArrowLink } from "@/components/shared/arrow-link";
import { DishCard } from "@/components/shared/dish-card";
import { Section } from "@/components/shared/section";
import type { BoundImageMedia } from "@/components/ui/Image";

export type SignatureBowlsProps = {
  id: string;
  title: string[];
  intro: string;
  action: { label: string; href: string };
  items: {
    number: string;
    name: string;
    description: string;
    price: string;
    media: BoundImageMedia;
    href?: string;
  }[];
};

export default function SignatureBowlsView({
  id,
  title,
  intro,
  action,
  items,
}: SignatureBowlsProps) {
  const headingId = `${id}-heading`;

  return (
    <Section
      id={id}
      aria-labelledby={headingId}
      spacing="standard"
      className="bg-background"
    >
      <div className="grid gap-6 desktop:grid-cols-[1.15fr_0.85fr] desktop:items-end">
        <h2
          id={headingId}
          className="t-h2 max-w-[16ch]"
        >
          {title.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h2>
        <div className="desktop:max-w-[36ch] desktop:justify-self-end desktop:text-right">
          <p className="t-body-lg text-foreground/65">
            {intro}
          </p>
          <ArrowLink href={action.href} align="end" className="mt-5 desktop:ml-auto">
            {action.label}
          </ArrowLink>
        </div>
      </div>

      <ul className="mt-12 grid grid-cols-2 gap-x-3 gap-y-11 mobile-xs:grid-cols-1 tablet:grid-cols-2 tablet:gap-x-4 desktop:mt-16 desktop:grid-cols-5 desktop:gap-x-6">
        {items.map((item) => (
          <li key={item.number}>
            <DishCard
              layout="strip"
              name={item.name}
              description={item.description}
              price={item.price}
              media={item.media}
              href={item.href}
            />
          </li>
        ))}
      </ul>
    </Section>
  );
}
