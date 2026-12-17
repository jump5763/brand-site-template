import { Section } from "@/components/shared/section";

export type LegalSection = {
  id: string;
  heading: string;
  paragraphs: string[];
};

export type LegalProps = {
  id: string;
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
};

export default function LegalDocumentView({
  id,
  title,
  updated,
  intro,
  sections,
}: LegalProps) {
  const headingId = `${id}-heading`;
  return (
    <Section
      id={id}
      aria-labelledby={headingId}
      spacing="none"
      className="page-top page-bottom"
    >
      <div className="reading-measure mx-auto">
        <h1 id={headingId} className="t-page-title text-primary">
          {title}
        </h1>
        <p className="mt-4 font-body text-[14px] leading-[1.5] font-medium text-muted-foreground">
          {updated}
        </p>
        <p className="mt-5 max-w-[52ch] font-body text-[18px] leading-[1.6] text-foreground">
          {intro}
        </p>

        {sections.map((section, index) => {
          const sectionHeadingId = `${id}-${section.id}-heading`;
          return (
            <section
              key={section.id}
              aria-labelledby={sectionHeadingId}
              className={
                index === 0
                  ? "mt-12 tablet:mt-16"
                  : "mt-10 border-t border-primary/25 pt-8 tablet:mt-12 tablet:pt-10"
              }
            >
              <h2 id={sectionHeadingId} className="t-subsection-title text-primary">
                {section.heading}
              </h2>
              {section.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="mt-3 font-body text-[16px] leading-[1.6] text-foreground"
                >
                  {paragraph}
                </p>
              ))}
            </section>
          );
        })}
      </div>
    </Section>
  );
}
