import { cn } from "@/lib/utils";
import { Body, type BodySize } from "@/components/ui/typography/Body";

export type SectionHeaderProps = {
  headingId: string;
  headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
  title: string;
  description?: string;
  descriptionSize?: BodySize;
  align?: "start" | "center";
  className?: string;
  headingClassName?: string;
  descriptionClassName?: string;
};

const headingTags = ["h1", "h2", "h3", "h4", "h5", "h6"] as const;

export function SectionHeader({
  headingId,
  headingLevel = 2,
  title,
  description,
  descriptionSize,
  align = "start",
  className,
  headingClassName,
  descriptionClassName,
}: SectionHeaderProps) {
  const HeadingTag = headingTags[headingLevel - 1];

  return (
    <div
      className={cn(
        "flex flex-col",
        align === "center" ? "items-center text-center" : "items-start",
        className,
      )}
    >
      <HeadingTag id={headingId} className={cn("t-h2", headingClassName)}>
        {title}
      </HeadingTag>
      {description ? (
        <div
          className={cn(
            "mt-4 max-w-[62ch] font-body text-muted-foreground",
            descriptionClassName,
          )}
        >
          <Body as="p" size={descriptionSize ?? "md"}>
            {description}
          </Body>
        </div>
      ) : null}
    </div>
  );
}
