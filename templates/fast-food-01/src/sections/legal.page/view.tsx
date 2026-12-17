import { Section } from "@/components/shared/section";
import { SiteContainer } from "@/components/shared/site-container";

export type LegalClause = { title: string; paragraphs: string[] };

export type LegalPageProps = {
  id: string;
  title: string;
  intro: string;
  clauses: LegalClause[];
  note?: string;
};

export default function LegalPageView({ id, title, intro, clauses, note }: LegalPageProps) {
  const headingId = `${id}-heading`;

  return (
    <Section
      id={id}
      aria-labelledby={headingId}
      spacing="none"
      container="none"
      className="bg-background pb-[80px] text-foreground desktop:pb-[120px]"
    >
      <SiteContainer className="pt-[96px] desktop:pt-[120px]">
        <h1 id={headingId} className="type-h1 text-primary">
          {title}
        </h1>
        <p className="prose-measure type-lead mt-[16px] text-muted-foreground">{intro}</p>
      </SiteContainer>

      <SiteContainer className="mt-[32px] desktop:mt-[48px]">
        <ul className="border-t border-border">
          {clauses.map((clause, index) => (
            <li
              key={`${id}-clause-${index}`}
              className="border-b border-border py-[32px] desktop:py-[48px]"
            >
              <h2 className="type-h3 text-primary">{clause.title}</h2>
              <div className="prose-measure mt-[12px] flex flex-col gap-[12px]">
                {clause.paragraphs.map((paragraph, paragraphIndex) => (
                  <p key={`${index}-${paragraphIndex}`} className="type-body text-muted-foreground">
                    {paragraph}
                  </p>
                ))}
              </div>
            </li>
          ))}
        </ul>

        {note ? (
          <p className="prose-measure type-caption mt-[24px] text-muted-foreground">{note}</p>
        ) : null}
      </SiteContainer>
    </Section>
  );
}
