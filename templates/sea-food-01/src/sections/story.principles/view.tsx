import { ActionLink } from "@/components/shared/action-link";
import { Section } from "@/components/shared/section";
import type { ResolvedAction } from "@/site-schema/runtime/resolve-link";

export type PrincipleItem = {
  title: string;
  description: string;
  action?: ResolvedAction;
};

export type PrinciplesProps = {
  id: string;
  label: string;
  statement: string;
  items: PrincipleItem[];
};

export default function PrinciplesView({ id, label, statement, items }: PrinciplesProps) {
  const statementId = `${id}-statement`;
  return (
    <Section id={id} aria-labelledby={statementId} spacing="standard">
      <div className="mx-auto max-w-[860px] text-center">
        <p className="t-eyebrow text-primary">{label}</p>
        <h2 id={statementId} className="t-section-title mt-4 text-foreground desktop:mt-6">
          {statement}
        </h2>
      </div>
      <ul className="mt-12 grid list-none gap-6 p-0 tablet:mt-16 tablet:grid-cols-3 desktop:mt-20 desktop:gap-8">
        {items.map((item) => (
          <li
            key={item.title}
            className="flex h-full flex-col rounded-lg border border-border bg-background p-6 desktop:p-8"
          >
            <h3 className="t-card-title text-primary">{item.title}</h3>
            <div className="mt-4 border-t border-border pt-4" />
            <p className="font-body text-[16px] leading-[1.6] text-foreground">
              {item.description}
            </p>
            {item.action ? (
              <div className="mt-auto pt-6">
                <ActionLink
                  href={item.action.href}
                  label={item.action.label}
                  variant="outline"
                  className="self-start px-4 text-[14px]"
                />
              </div>
            ) : null}
          </li>
        ))}
      </ul>
    </Section>
  );
}
