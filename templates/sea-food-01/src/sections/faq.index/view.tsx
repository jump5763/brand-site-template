import { Phone } from "lucide-react";
import { Section } from "@/components/shared/section";
import { FaqAccordion, type FaqEntry } from "@/components/shared/faq-accordion";

export type FaqGroupView = {
  id: string;
  name: string;
  items: FaqEntry[];
};

export type FaqProps = {
  id: string;
  title: string;
  intro: string;
  groups: FaqGroupView[];
  contact: { title: string; body: string; phone: string; phoneHref: string };
};

export default function FaqView({ id, title, intro, groups, contact }: FaqProps) {
  const headingId = `${id}-heading`;
  return (
    <Section
      id={id}
      aria-labelledby={headingId}
      spacing="none"
      className="page-top page-bottom"
    >
      <div className="reading-measure mx-auto">
        <div className="text-center">
          <h1 id={headingId} className="t-page-title text-primary">
            {title}
          </h1>
          <p className="mx-auto mt-5 max-w-[52ch] font-body text-[18px] leading-[1.6] text-foreground">
            {intro}
          </p>
        </div>

        {groups.map((group, index) => {
          const groupHeadingId = `${id}-${group.id}-heading`;
          return (
            <section
              key={group.id}
              aria-labelledby={groupHeadingId}
              className={
                index === 0
                  ? "mt-12 tablet:mt-16"
                  : "mt-12 border-t border-primary/25 pt-10 tablet:mt-16 tablet:pt-12"
              }
            >
              <h2 id={groupHeadingId} className="t-subsection-title text-primary">
                {group.name}
              </h2>
              <div className="mt-4">
                <FaqAccordion items={group.items} />
              </div>
            </section>
          );
        })}

        <div className="mt-14 border-t border-primary/25 pt-8 tablet:mt-16">
          <h2 className="t-subsection-title text-primary">{contact.title}</h2>
          <p className="mt-3 max-w-[52ch] font-body text-[16px] leading-[1.6] text-foreground">
            {contact.body}
          </p>
          <a
            href={contact.phoneHref}
            className="mt-2 inline-flex min-h-[44px] items-center gap-2 font-body text-[16px] leading-[1.6] font-medium text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
          >
            <Phone aria-hidden="true" className="size-4" strokeWidth={1.5} />
            {contact.phone}
          </a>
        </div>
      </div>
    </Section>
  );
}
