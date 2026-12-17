import { Section } from "@/components/shared/section";
import { SiteContainer } from "@/components/shared/site-container";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export type FaqPageQuestion = { question: string; answer: string };

export type FaqPageGroup = { title: string; questions: FaqPageQuestion[] };

export type FaqPageProps = {
  id: string;
  title: string;
  intro: string;
  groups: FaqPageGroup[];
  note?: string;
};

export default function FaqPageView({ id, title, intro, groups, note }: FaqPageProps) {
  const headingId = `${id}-heading`;

  return (
    <Section
      id={id}
      aria-labelledby={headingId}
      spacing="none"
      container="none"
      className="bg-background pb-[64px] text-foreground desktop:pb-[96px]"
    >
      <SiteContainer className="pt-[96px] text-center desktop:pt-[120px]">
        <h1 id={headingId} className="type-h1 text-primary">
          {title}
        </h1>
        <p className="prose-measure type-lead mx-auto mt-[16px] text-muted-foreground">
          {intro}
        </p>
      </SiteContainer>

      <SiteContainer className="mt-[48px] desktop:mt-[64px]">
        <div className="mx-auto flex max-w-[880px] flex-col gap-[48px] desktop:gap-[64px]">
          {groups.map((group, groupIndex) => (
            <div key={`${id}-group-${groupIndex}`}>
              <h2 className="type-h2 text-center text-primary">{group.title}</h2>

              <Accordion
                type="single"
                collapsible
                className="mt-[16px] border-t border-border"
              >
                {group.questions.map((entry, questionIndex) => (
                  <AccordionItem
                    key={`${groupIndex}-${questionIndex}`}
                    value={`${id}-question-${groupIndex}-${questionIndex}`}
                    className="border-b border-border"
                  >
                    <AccordionTrigger className="group min-h-[44px] items-start justify-between gap-[16px] py-[16px] text-left hover:no-underline [&>svg]:hidden">
                      <span className="type-h5 font-heading text-primary">
                        {entry.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className="relative mt-[4px] size-[16px] shrink-0"
                      >
                        <span className="absolute left-0 top-1/2 h-[1.5px] w-full -translate-y-1/2 bg-primary" />
                        <span className="absolute left-1/2 top-0 h-full w-[1.5px] -translate-x-1/2 bg-primary transition-transform duration-200 group-data-[state=open]:scale-y-0" />
                      </span>
                    </AccordionTrigger>
                    <AccordionContent className="type-body pb-[16px] pr-[32px] text-left text-muted-foreground">
                      {entry.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ))}

          {note ? (
            <p className="prose-measure type-caption mx-auto text-center text-muted-foreground">
              {note}
            </p>
          ) : null}
        </div>
      </SiteContainer>
    </Section>
  );
}
