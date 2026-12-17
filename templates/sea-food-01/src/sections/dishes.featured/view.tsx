import Link from "next/link";
import { Section } from "@/components/shared/section";
import { TextLink } from "@/components/shared/action-link";
import { Image } from "@/components/ui/Image";
import type { ResolvedMedia } from "@/site-schema/runtime/resolve-media";
import type { ResolvedAction } from "@/site-schema/runtime/resolve-link";

export type FeaturedDish = {
  slug: string;
  name: string;
  description: string;
  priceLabel: string;
  href: string;
  image: ResolvedMedia;
};

export type FeaturedProps = {
  id: string;
  title: string;
  intro: string;
  action: ResolvedAction;
  dishes: FeaturedDish[];
};

const placements = [
  "tablet:col-span-5 tablet:col-start-4 desktop:col-span-6 desktop:col-start-7 desktop:row-start-1",
  "tablet:col-span-4 tablet:col-start-1 desktop:col-span-7 desktop:col-start-1 desktop:row-start-2 desktop:mt-10",
  "tablet:col-span-4 tablet:col-start-5 desktop:col-span-5 desktop:col-start-8 desktop:row-start-2 desktop:mt-40",
];

const aspectRatios = ["aspect-[4/5]", "aspect-[3/2]", "aspect-[4/5]"];

export default function FeaturedView({ id, title, intro, action, dishes }: FeaturedProps) {
  const headingId = `${id}-heading`;
  return (
    <Section id={id} aria-labelledby={headingId}>
      <div className="grid-site gap-y-12 desktop:gap-y-16">
        <div className="col-span-4 tablet:col-span-3 desktop:col-span-5 desktop:row-start-1">
          <h2 id={headingId} className="t-section-title max-w-[16ch] text-primary">
            {title}
          </h2>
          <p className="mt-4 max-w-[38ch] font-body text-[18px] leading-[1.6] text-foreground">
            {intro}
          </p>
          <TextLink href={action.href} label={action.label} className="mt-5" />
        </div>
        {dishes.map((dish, index) => (
          <Link
            key={dish.slug}
            href={dish.href}
            className={`group col-span-4 flex flex-col ${placements[index] ?? "tablet:col-span-4"}`}
          >
            <div className={`overflow-hidden bg-muted ${aspectRatios[index] ?? "aspect-[4/5]"}`}>
              <Image
                media={dish.image}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transform-none motion-reduce:transition-none"
              />
            </div>
            <h3 className="t-card-title mt-5">
              <span className="text-primary underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-primary/50">
                {dish.name}
              </span>
            </h3>
            <p className="mt-2 max-w-[46ch] font-body text-[16px] leading-[1.6] text-foreground">
              {dish.description}
            </p>
            <p className="mt-3 font-body text-[14px] leading-[1.5] font-semibold text-foreground">
              {dish.priceLabel}
            </p>
          </Link>
        ))}
      </div>
    </Section>
  );
}
