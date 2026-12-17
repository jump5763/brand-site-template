import { CapsuleLink } from "@/components/shared/capsule-link";
import { DisclosureList } from "@/components/shared/disclosure-list";
import { Section } from "@/components/shared/section";

export type FaqPreviewProps = {
  id: string;
  title: string;
  description: string;
  items: { id: string; question: string; answer: string }[];
  action: { label: string; href: string };
};

export default function FaqPreviewView({ id, title, description, items, action }: FaqPreviewProps) {
  return (
    <Section id={id} container="none" className="bg-background">
      <div className="container-site">
        <div className="grid gap-10 desktop:grid-cols-12 desktop:gap-12">
          <div className="desktop:col-span-5">
            <h2 className="t-h2 text-foreground">{title}</h2>
            <p className="reading-measure t-lead mt-5 text-muted-foreground">
              {description}
            </p>
            <div className="mt-8">
              <CapsuleLink href={action.href} showArrow>
                {action.label}
              </CapsuleLink>
            </div>
          </div>

          <div className="desktop:col-span-6 desktop:col-start-7">
            <DisclosureList items={items} idPrefix={`${id}-faq`} tone="cream" />
          </div>
        </div>
      </div>
    </Section>
  );
}
