import { PageHero } from "@/components/shared/page-hero";
import { Section } from "@/components/shared/section";
import { SiteContainer } from "@/components/shared/site-container";

export type LegalDocumentProps = {
  id: string;
  title: string;
  description: string;
  sections: { heading: string; paragraphs?: string[]; bullets?: string[] }[];
};

export default function LegalDocumentView({
  id,
  title,
  description,
  sections,
}: LegalDocumentProps) {
  return (
    <Section id={id} container="none" className="bg-background">
      <PageHero title={title} description={description} />

      <SiteContainer className="mt-16 tablet:mt-24">
        <div className="reading-measure mx-auto flex flex-col gap-10 text-center">
          {sections.map((section, index) => (
            <div
              key={section.heading}
              className={index === 0 ? undefined : "border-t border-border pt-10"}
            >
              <h2 className="t-h3 text-foreground">{section.heading}</h2>
              <div className="mt-4 flex flex-col gap-4">
                {section.paragraphs?.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)} className="t-body text-foreground/80">
                    {paragraph}
                  </p>
                ))}
                {section.bullets ? (
                  <ul className="flex flex-col gap-3">
                    {section.bullets.map((bullet) => (
                      <li key={bullet.slice(0, 40)} className="t-body text-foreground/80">
                        <span
                          aria-hidden="true"
                          className="mr-2 inline-block size-1.5 rounded-full bg-primary align-middle"
                        />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      </SiteContainer>
    </Section>
  );
}
