"use client";

import Link from "next/link";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export type FaqEntry = {
  id: string;
  question: string;
  answer: string;
  link?: { label: string; href: string };
};

type FaqAccordionProps = {
  items: FaqEntry[];
  className?: string;
};

export function FaqAccordion({ items, className }: FaqAccordionProps) {
  if (items.length === 0) return null;

  return (
    <AccordionPrimitive.Root
      type="single"
      collapsible
      className={cn("w-full border-t border-primary/25", className)}
    >
      {items.map((item) => (
        <AccordionPrimitive.Item
          key={item.id}
          value={item.id}
          className="border-b border-primary/25"
        >
          <AccordionPrimitive.Header>
            <AccordionPrimitive.Trigger className="group flex w-full items-center justify-between gap-6 py-5 text-left font-body text-[16px] font-medium leading-[1.5] text-foreground transition-colors duration-200 hover:text-primary">
              <span>{item.question}</span>
              <span
                aria-hidden="true"
                className="relative size-5 shrink-0 text-primary"
              >
                <Plus
                  className="absolute inset-0 size-5 opacity-100 transition-opacity duration-200 group-data-[state=open]:opacity-0 motion-reduce:transition-none"
                  strokeWidth={1.5}
                />
                <Minus
                  className="absolute inset-0 size-5 opacity-0 transition-opacity duration-200 group-data-[state=open]:opacity-100 motion-reduce:transition-none"
                  strokeWidth={1.5}
                />
              </span>
            </AccordionPrimitive.Trigger>
          </AccordionPrimitive.Header>
          <AccordionPrimitive.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down motion-reduce:animate-none">
            <div className="max-w-[62ch] pb-6 pr-8 font-body text-[16px] leading-[1.6] text-foreground">
              <p>{item.answer}</p>
              {item.link ? (
                <Link
                  href={item.link.href}
                  className="mt-3 inline-flex min-h-[44px] items-center font-body text-[16px] font-medium text-primary underline decoration-primary/40 underline-offset-[7px] transition-colors hover:decoration-primary"
                >
                  {item.link.label}
                </Link>
              ) : null}
            </div>
          </AccordionPrimitive.Content>
        </AccordionPrimitive.Item>
      ))}
    </AccordionPrimitive.Root>
  );
}
