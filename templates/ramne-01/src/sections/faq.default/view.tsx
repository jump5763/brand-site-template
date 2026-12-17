"use client";

import { Minus, Plus } from "lucide-react";

import { ArrowLink } from "@/components/shared/arrow-link";
import { Section } from "@/components/shared/section";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export type FaqProps = {
  id: string;
  title: string[];
  intro?: string;
  items: {
    question: string;
    answer: string;
    action?: { label: string; href: string };
  }[];
};

export default function FaqView({ id, title, intro, items }: FaqProps) {
  const headingId = `${id}-heading`;

  return (
    <Section
      id={id}
      aria-labelledby={headingId}
      spacing="spacious"
      className="bg-background"
    >
      <div className="grid gap-8 desktop:grid-cols-[0.8fr_1.2fr] desktop:gap-x-6">
        <div>
          <h2
            id={headingId}
            className="t-h2 max-w-[14ch]"
          >
            {title.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h2>
          {intro ? (
            <p className="mt-6 max-w-[32ch] t-body-lg text-muted-foreground">
              {intro}
            </p>
          ) : null}
        </div>

        <Accordion
          type="single"
          collapsible
          className="border-t border-border"
        >
          {items.map((item, index) => (
            <AccordionItem
              key={item.question}
              value={`faq-${index + 1}`}
              className="border-b border-border"
            >
              <AccordionTrigger className="group gap-6 py-5 t-card-title text-foreground hover:no-underline [&>svg]:hidden">
                <span className="pr-2 text-left">{item.question}</span>
                <span className="flex size-6 shrink-0 items-center justify-center">
                  <Plus
                    aria-hidden="true"
                    className="size-4 text-foreground transition-transform duration-200 group-hover:scale-110 group-data-[state=open]:hidden"
                  />
                  <Minus
                    aria-hidden="true"
                    className="hidden size-4 text-primary group-data-[state=open]:block"
                  />
                </span>
              </AccordionTrigger>
              <AccordionContent className="pb-6 pr-10 group-data-[state=open]:animate-answer-in">
                <p className="max-w-[62ch] t-body-sm text-foreground/65">
                  {item.answer}
                </p>
                {item.action ? (
                  <ArrowLink href={item.action.href} className="mt-4">
                    {item.action.label}
                  </ArrowLink>
                ) : null}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </Section>
  );
}
