import { Section } from "@/components/shared/section";
import { TextLink } from "@/components/shared/action-link";
import { Image } from "@/components/ui/Image";
import type { ResolvedMedia } from "@/site-schema/runtime/resolve-media";
import type { ResolvedAction } from "@/site-schema/runtime/resolve-link";

export type PairDish = {
  slug: string;
  name: string;
  description: string;
  href: string;
  image: ResolvedMedia;
};

export type PairProps = {
  id: string;
  title: string;
  intro: string;
  action: ResolvedAction;
  dishes: PairDish[];
};

const columnPlacement = [
  "tablet:col-span-4 tablet:col-start-1 desktop:col-span-4 desktop:col-start-1",
  "tablet:col-span-4 tablet:col-start-5 desktop:col-span-4 desktop:col-start-5",
  "tablet:col-span-4 tablet:col-start-3 desktop:col-span-4 desktop:col-start-9",
];

export default function PairView({ id, title, intro, action, dishes }: PairProps) {
  const headingId = `${id}-heading`;

  return (
    <Section id={id} aria-labelledby={headingId} spacing="spacious">
      <div className="mx-auto max-w-[620px] text-center">
        <h2 id={headingId} className="t-section-title text-primary">
          {title}
        </h2>
        <p className="mx-auto mt-4 max-w-[46ch] font-body text-[18px] leading-[1.6] text-foreground">
          {intro}
        </p>
      </div>

      <div className="grid-site mt-12 gap-y-14 tablet:mt-16 tablet:gap-y-16 desktop:gap-y-0">
        {dishes.map((dish, index) => (
          <article
            key={dish.slug}
            className={`col-span-4 flex flex-col items-center text-center ${columnPlacement[index] ?? ""}`}
          >
            <h3 className="t-card-title text-primary">{dish.name}</h3>
            <div className="mt-5 aspect-[4/3] w-full max-w-[480px] overflow-hidden bg-secondary">
              <Image media={dish.image} loading="lazy" className="size-full object-cover" />
            </div>
            <p className="mt-5 max-w-[38ch] font-body text-[16px] leading-[1.6] text-foreground">
              {dish.description}
            </p>
            <TextLink href={dish.href} label="View dish" className="mt-3" />
          </article>
        ))}
      </div>

      <div className="mt-10 flex justify-center tablet:mt-12">
        <TextLink href={action.href} label={action.label} />
      </div>
    </Section>
  );
}
