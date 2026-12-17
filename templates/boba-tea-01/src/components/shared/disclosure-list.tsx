"use client";

import { Minus, Plus } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { iconControl, iconControlRowTone } from "@/components/shared/icon-control";
import { cn } from "@/lib/utils";

export type DisclosureItem = {
  id: string;
  question: string;
  answer: string;
};

export type DisclosureListProps = {
  items: DisclosureItem[];
  idPrefix: string;
  tone?: "light" | "wine" | "cream";
  className?: string;
};

const dividerClasses = {
  light: "border-border",
  wine: "border-primary-foreground/25",
  cream: "border-primary/15",
} as const;

const questionClasses = {
  light: "text-foreground",
  wine: "text-primary-foreground",
  cream: "text-foreground",
} as const;

const answerClasses = {
  light: "text-muted-foreground",
  wine: "text-primary-foreground/85",
  cream: "text-foreground/75",
} as const;

const controlClasses = {
  light: iconControlRowTone.light,
  wine: iconControlRowTone.wine,
  cream: iconControlRowTone.light,
} as const;

export function DisclosureList({
  items,
  idPrefix,
  tone = "light",
  className,
}: DisclosureListProps) {
  return (
    <Accordion type="multiple" className={cn("w-full", className)}>
      {items.map((item) => (
        <AccordionItem
          key={item.id}
          value={item.id}
          className={cn("border-b", dividerClasses[tone])}
        >
          <AccordionTrigger
            className={cn(
              "group gap-6 py-6 text-left hover:no-underline tablet:py-7 [&>svg]:hidden",
              questionClasses[tone],
            )}
          >
            <span id={`${idPrefix}-${item.id}`} className="t-h5 flex-1 pr-2">
              {item.question}
            </span>
            <span className={cn(iconControl, "size-11", controlClasses[tone])}>
              <Plus
                aria-hidden="true"
                strokeWidth={1.5}
                className="size-5 group-data-[state=open]:hidden"
              />
              <Minus
                aria-hidden="true"
                strokeWidth={1.5}
                className="hidden size-5 group-data-[state=open]:block"
              />
              <span className="sr-only">Toggle answer</span>
            </span>
          </AccordionTrigger>
          <AccordionContent className={cn("pb-7 pr-16", answerClasses[tone])}>
            <p className="t-body">{item.answer}</p>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
