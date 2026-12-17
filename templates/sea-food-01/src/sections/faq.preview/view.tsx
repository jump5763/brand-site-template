import { Section } from "@/components/shared/section";
import { FaqAccordion, type FaqEntry } from "@/components/shared/faq-accordion";

export type FaqPreviewProps = {
  id: string;
  title: string;
  intro: string;
  items: FaqEntry[];
};

export default function PreviewView({ id, title, intro, items }: FaqPreviewProps) {
  const headingId = `${id}-heading`;
  return (
    <Section id={id} aria-labelledby={headingId}>
      <div className="grid-site gap-y-10">
        <div className="col-span-4 tablet:col-span-8 desktop:col-span-5">
          <h2 id={headingId} className="t-section-title max-w-[14ch] text-primary">
            {title}
          </h2>
          <p className="mt-4 max-w-[36ch] font-body text-[18px] leading-[1.6] text-foreground">
            {intro}
          </p>
        </div>
        <div className="col-span-4 tablet:col-span-8 desktop:col-span-7 desktop:col-start-6">
          <FaqAccordion items={items} />
        </div>
      </div>
    </Section>
  );
}
