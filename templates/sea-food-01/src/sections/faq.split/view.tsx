import { FaqAccordion, type FaqEntry } from "@/components/shared/faq-accordion";
import { TextLink } from "@/components/shared/action-link";
import { Section } from "@/components/shared/section";
import type { ResolvedAction } from "@/site-schema/runtime/resolve-link";

export type SplitProps = {
  id: string;
  title: string;
  intro: string;
  items: FaqEntry[];
  allFaq: ResolvedAction;
};

export default function SplitView({ id, title, intro, items, allFaq }: SplitProps) {
  const headingId = `${id}-heading`;

  return (
    <Section id={id} aria-labelledby={headingId} spacing="standard">
      <div className="reading-measure mx-auto text-center">
        <h2 id={headingId} className="t-section-title text-primary">
          {title}
        </h2>
        <p className="mx-auto mt-4 max-w-[52ch] font-body text-[18px] leading-[1.6] text-foreground">
          {intro}
        </p>
        <div className="mt-8 text-left">
          <FaqAccordion items={items} />
        </div>
        <div className="mt-8 flex justify-center">
          <TextLink href={allFaq.href} label={allFaq.label} />
        </div>
      </div>
    </Section>
  );
}
