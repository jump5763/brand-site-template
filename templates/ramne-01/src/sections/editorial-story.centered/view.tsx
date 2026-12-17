import { Section } from "@/components/shared/section";

export type EditorialStoryProps = {
  id: string;
  title: string[];
  paragraphs: string[];
  signature?: string;
};

export default function EditorialStoryView({
  id,
  title,
  paragraphs,
  signature,
}: EditorialStoryProps) {
  const headingId = `${id}-heading`;

  return (
    <Section
      id={id}
      aria-labelledby={headingId}
      spacing="spacious"
      className="bg-background"
    >
      <div className="mx-auto flex max-w-[820px] flex-col items-center text-center">
        <h2 id={headingId} className="t-h2 max-w-[22ch]">
          {title.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h2>

        <div className="mt-10 flex max-w-[58ch] flex-col gap-5 text-left desktop:mt-14">
          {paragraphs.map((paragraph) => (
            <p
              key={paragraph.slice(0, 32)}
              className="t-body text-foreground/80"
            >
              {paragraph}
            </p>
          ))}
          {signature ? (
            <p className="mt-2 t-caption text-primary">
              {signature}
            </p>
          ) : null}
        </div>
      </div>
    </Section>
  );
}
