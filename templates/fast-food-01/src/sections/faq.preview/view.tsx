import { Section } from "@/components/shared/section";
import { SiteContainer } from "@/components/shared/site-container";
import { PillButton } from "@/components/shared/pill-button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export type FaqPreviewProps = {
  id: string;
  title: string;
  description?: string;
  action: { label: string; href: string };
  questions: { question: string; answer: string }[];
};

export default function FaqPreviewView({
  id,
  title,
  description,
  action,
  questions,
}: FaqPreviewProps) {
  const headingId = `${id}-heading`;

  return (
    <Section
      id={id}
      aria-labelledby={headingId}
      spacing="none"
      container="none"
      className="bg-secondary py-[80px] text-secondary-foreground desktop:py-[96px]"
    >
      <SiteContainer className="text-center">
        <h2 id={headingId} className="type-h2 text-primary">
          {title}
        </h2>
        {description ? (
          <p className="prose-measure type-body mx-auto mt-[16px] text-muted-foreground">
            {description}
          </p>
        ) : null}
      </SiteContainer>

      <SiteContainer className="mt-[32px] desktop:mt-[48px]">
        <div className="mx-auto max-w-[880px]">
          <Accordion
            type="single"
            collapsible
            className="border-t border-border"
          >
            {questions.map((entry, index) => (
              <AccordionItem
                key={entry.question}
                value={`${id}-question-${index}`}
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
                <AccordionContent className="type-body pb-[16px] text-left text-muted-foreground">
                  {entry.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </SiteContainer>

      <SiteContainer className="mt-[32px] flex justify-center">
        <PillButton href={action.href} variant="primary">
          {action.label}
        </PillButton>
      </SiteContainer>
    </Section>
  );
}
