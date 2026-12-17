import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import type { BoundImageMedia } from "@/components/ui/Image";
import { CapsuleLink } from "@/components/shared/capsule-link";
import { PageHero } from "@/components/shared/page-hero";
import { Section } from "@/components/shared/section";

export type MenuItemProps = {
  id: string;
  name: string;
  categoryHref: string;
  backLabel: string;
  description: string;
  price: string;
  badge?: string;
  image: BoundImageMedia;
  orderAction: { label: string; href: string };
};

export default function MenuItemView({
  id,
  name,
  categoryHref,
  backLabel,
  description,
  price,
  badge,
  image,
  orderAction,
}: MenuItemProps) {
  return (
    <Section id={id} container="none" className="bg-background" aria-labelledby={`${id}-title`}>
      <PageHero
        titleId={`${id}-title`}
        titleClassName="t-h2"
        leading={
          <Link
            href={categoryHref}
            className="mb-8 inline-flex min-h-11 items-center gap-2 t-body-sm font-medium text-muted-foreground underline-offset-[6px] transition-colors duration-200 hover:text-foreground hover:underline"
          >
            <ArrowLeft aria-hidden="true" strokeWidth={1.5} className="size-4" />
            {backLabel}
          </Link>
        }
        title={name}
        meta={
          <>
            <p className="t-h4 leading-none text-foreground">{price}</p>
            {badge ? (
              <span className="t-eyebrow inline-flex items-center rounded-full bg-secondary px-3 py-1 text-secondary-foreground">
                {badge}
              </span>
            ) : null}
          </>
        }
        description={description}
        media={image}
        mediaSide="start"
        copyAlign="start"
        copyVerticalAlign="start"
      >
        <h2 className="mt-8 t-eyebrow text-primary">Dish Story</h2>
        <p className="reading-measure t-lead mt-3 text-foreground/80">{description}</p>
        <div className="mt-8">
          <CapsuleLink href={orderAction.href} showArrow>
            {orderAction.label}
          </CapsuleLink>
        </div>
      </PageHero>
    </Section>
  );
}
