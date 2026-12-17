import { Section } from "@/components/shared/section";

export type LegalDocumentProps = {
  id: string;
  title: string;
  updatedLabel: string;
  intro?: string;
  blocks: { heading: string; paragraphs: string[] }[];
};

export default function LegalDocumentView({
  id,
  title,
  updatedLabel,
  intro,
  blocks,
}: LegalDocumentProps) {
  const headingId = `${id}-heading`;

  return (
    <Section
      id={id}
      aria-labelledby={headingId}
      spacing="spacious"
      className="bg-background"
    >
      <div className="mx-auto max-w-[720px]">
        <p className="t-eyebrow text-primary">
          {updatedLabel}
        </p>
        <h1 id={headingId} className="t-h1 mt-4">
          {title}
        </h1>
        {intro ? (
          <p className="mt-6 max-w-[62ch] t-body-lg text-foreground/70">
            {intro}
          </p>
        ) : null}

        <div className="mt-12 flex flex-col">
          {blocks.map((block) => (
            <section
              key={block.heading}
              className="border-t border-border py-7"
            >
              <h2 className="t-eyebrow text-muted-foreground">
                {block.heading}
              </h2>
              <div className="mt-3 flex flex-col gap-3">
                {block.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 32)}
                    className="max-w-[66ch] t-body text-foreground/75"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </Section>
  );
}
