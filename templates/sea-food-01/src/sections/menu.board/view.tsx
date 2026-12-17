import Link from "next/link";
import { Section } from "@/components/shared/section";
import { SectionTabBar } from "@/components/shared/section-tab-nav";
import { SiteContainer } from "@/components/shared/site-container";

export type MenuItemView = {
  slug: string;
  name: string;
  description: string;
  priceLabel: string;
  href: string;
};

export type MenuCategoryView = {
  id: string;
  name: string;
  intro?: string;
  items: MenuItemView[];
};

export type MenuProps = {
  id: string;
  title: string;
  intro: string;
  navLabel: string;
  categories: MenuCategoryView[];
};

export default function MenuView({
  id,
  title,
  intro,
  navLabel,
  categories,
}: MenuProps) {
  const headingId = `${id}-heading`;
  return (
    <Section
      id={id}
      aria-labelledby={headingId}
      spacing="none"
      container="none"
      className="page-bottom"
    >
      <SiteContainer className="page-top pb-10 tablet:pb-12">
        <div className="reading-measure mx-auto text-center">
          <h1 id={headingId} className="t-page-title text-primary">
            {title}
          </h1>
          <p className="mx-auto mt-5 max-w-[52ch] font-body text-[18px] leading-[1.6] text-foreground">
            {intro}
          </p>
        </div>
      </SiteContainer>

      <SectionTabBar
        items={categories.map(({ id: categoryId, name }) => ({
          id: categoryId,
          name,
        }))}
        label={navLabel}
      />

      <SiteContainer>
        {/* Every section pads its own top edge, so a tab jump leaves room for its heading. */}
        {categories.map((category, index) => {
          const categoryHeadingId = `${category.id}-heading`;
          return (
            <section
              key={category.id}
              id={category.id}
              aria-labelledby={categoryHeadingId}
              className={
                index === 0
                  ? "section-anchor pt-10 tablet:pt-14"
                  : "section-anchor mt-12 border-t border-primary/25 pt-10 tablet:mt-16 tablet:pt-12"
              }
            >
              <h2 id={categoryHeadingId} className="t-subsection-title text-primary">
                {category.name}
              </h2>
              {category.intro ? (
                <p className="mt-3 max-w-[54ch] font-body text-[18px] leading-[1.6] text-foreground">
                  {category.intro}
                </p>
              ) : null}
              <ul className="grid-site mt-8 gap-y-4 tablet:gap-y-6">
                {category.items.map((item) => (
                  <li key={item.slug} className="col-span-4 flex h-full flex-col">
                    <h3 className="t-card-title">
                      <Link
                        href={item.href}
                        className="text-primary underline decoration-transparent underline-offset-4 transition-colors duration-200 hover:decoration-primary/50"
                      >
                        {item.name}
                      </Link>
                    </h3>
                    <p className="mt-2 max-w-[46ch] font-body text-[16px] leading-[1.6] text-foreground">
                      {item.description}
                    </p>
                    <p className="mt-auto pt-4 font-body text-[14px] leading-[1.5] font-semibold text-foreground">
                      {item.priceLabel}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </SiteContainer>
    </Section>
  );
}
