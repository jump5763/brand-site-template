import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ActionLink } from "@/components/shared/action-link";
import { Section } from "@/components/shared/section";
import { Image } from "@/components/ui/Image";
import type { ResolvedAction } from "@/site-schema/runtime/resolve-link";
import type { ResolvedMedia } from "@/site-schema/runtime/resolve-media";

export type DishVariant = {
  label: string;
  price: string;
};

export type DishRecommendation = {
  slug: string;
  name: string;
  priceLabel: string;
  href: string;
  image: ResolvedMedia;
};

export type DishProps = {
  id: string;
  name: string;
  description: string;
  story: string;
  categoryName: string;
  priceLabel: string;
  variants?: readonly DishVariant[];
  ingredients?: readonly string[];
  dietary?: readonly string[];
  allergens?: readonly string[];
  image: ResolvedMedia;
  backHref: string;
  backLabel: string;
  order: ResolvedAction;
  orderNote: string;
  recommendations: readonly DishRecommendation[];
};

type DetailGroup = {
  term: string;
  items: readonly string[];
};

export default function DishView({
  id,
  name,
  description,
  story,
  categoryName,
  priceLabel,
  variants,
  ingredients,
  dietary,
  allergens,
  image,
  backHref,
  backLabel,
  order,
  orderNote,
  recommendations,
}: DishProps) {
  const headingId = `${id}-heading`;
  const detailGroups = (
    [
      { term: "Ingredients", items: ingredients ?? [] },
      { term: "Dietary", items: dietary ?? [] },
      { term: "Allergens", items: allergens ?? [] },
    ] satisfies DetailGroup[]
  ).filter((group) => group.items.length > 0);

  return (
    <Section id={id} aria-labelledby={headingId} spacing="none" className="py-4">
      <div className="grid-site gap-y-8 desktop:gap-y-10">
        <div className="col-span-4 tablet:col-span-8 desktop:col-span-12 desktop:row-start-1">
          <Link
            href={backHref}
            className="inline-flex min-h-[44px] items-center gap-2 font-body text-[16px] leading-[1.6] font-medium text-primary underline decoration-primary/30 underline-offset-[6px] transition-colors duration-200 hover:decoration-primary"
          >
            <ArrowLeft aria-hidden="true" className="size-4" strokeWidth={1.5} />
            <span>{backLabel}</span>
          </Link>
        </div>

        <div className="col-span-4 tablet:col-span-8 desktop:col-span-7 desktop:col-start-1 desktop:row-start-2">
          <div className="aspect-[4/3] overflow-hidden bg-muted tablet:aspect-[16/10] desktop:sticky desktop:top-28 desktop:aspect-[5/4]">
            <Image media={image} loading="eager" className="h-full w-full object-cover" />
          </div>
        </div>

        <div className="col-span-4 flex flex-col gap-8 tablet:col-span-8 desktop:col-span-5 desktop:col-start-8 desktop:row-start-2">
          <div className="bg-card p-6 tablet:p-8">
            <p className="t-eyebrow text-primary">{categoryName}</p>
            <h1 id={headingId} className="t-page-title mt-3 text-primary">
              {name}
            </h1>
            <p className="mt-4 font-body text-[16px] leading-[1.6] text-foreground">
              {description}
            </p>

            <div className="mt-6 border-t border-primary/20 pt-5">
              {variants && variants.length > 0 ? (
                <ul className="space-y-2">
                  {variants.map((variant) => (
                    <li
                      key={variant.label}
                      className="flex items-baseline justify-between gap-4 font-body text-[14px] leading-[1.5]"
                    >
                      <span className="text-foreground">{variant.label}</span>
                      <span className="font-semibold text-foreground">{variant.price}</span>
                    </li>
                  ))}
                </ul>
              ) : priceLabel ? (
                <p className="font-body text-[18px] font-semibold leading-[1.6] text-foreground">
                  {priceLabel}
                </p>
              ) : null}
            </div>

            <div className="mt-6">
              <ActionLink href={order.href} label={order.label} className="w-full" />
              <p className="mt-3 font-body text-[12px] leading-[1.5] text-foreground">
                {orderNote}
              </p>
            </div>
          </div>

          {story ? (
            <div>
              <h2 className="t-subsection-title text-primary">Dish story</h2>
              <p className="mt-3 font-body text-[16px] leading-[1.6] text-foreground">{story}</p>
            </div>
          ) : null}

          {detailGroups.length > 0 ? (
            <div>
              <h2 className="t-subsection-title text-primary">Ingredients and notes</h2>
              <dl className="mt-5 grid gap-5 tablet:grid-cols-2">
                {detailGroups.map((group) => (
                  <div key={group.term}>
                    <dt className="t-eyebrow text-primary">{group.term}</dt>
                    <dd className="mt-2 font-body text-[16px] leading-[1.6] text-foreground">
                      {group.items.join(", ")}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ) : null}
        </div>
      </div>

      {recommendations.length > 0 ? (
        <section
          aria-labelledby={`${id}-recommendations`}
          className="mt-20 border-t border-primary/20 pb-20 pt-16"
        >
          <h2 id={`${id}-recommendations`} className="t-subsection-title text-primary">
            More from the menu
          </h2>
          <ul className="grid-site mt-6 gap-y-8">
            {recommendations.map((item) => (
              <li key={item.slug} className="col-span-4">
                <Link href={item.href} className="group flex flex-col">
                  <div className="aspect-[4/3] overflow-hidden bg-muted">
                    <Image
                      media={item.image}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transform-none motion-reduce:transition-none"
                    />
                  </div>
                  <h3 className="t-card-title mt-4">
                    <span className="text-primary underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-primary/50">
                      {item.name}
                    </span>
                  </h3>
                  <p className="mt-1 font-body text-[14px] leading-[1.5] font-semibold text-foreground">
                    {item.priceLabel}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </Section>
  );
}
