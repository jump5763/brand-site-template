import { DisclosureList } from "@/components/shared/disclosure-list";
import { Section } from "@/components/shared/section";

export type FaqGroupsProps = {
  id: string;
  groups: {
    id: string;
    name: string;
    description?: string;
    items: { id: string; question: string; answer: string }[];
  }[];
};

export default function FaqGroupsView({ id, groups }: FaqGroupsProps) {
  return (
    <Section
      id={id}
      container="none"
      className="bg-primary text-primary-foreground"
    >
      <div className="container-site">
        <div className="grid gap-12 desktop:grid-cols-12 desktop:gap-12">
          <div className="desktop:col-span-4">
            <ul className="flex flex-col gap-2 desktop:sticky desktop:top-8">
              {groups.map((group) => (
                <li key={group.id}>
                  <a
                    href={`#${id}-${group.id}`}
                    className="inline-flex min-h-11 items-center rounded-full border border-background/30 px-4 t-body-sm text-background/85 transition-colors duration-200 hover:bg-background hover:text-primary"
                  >
                    {group.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-12 desktop:col-span-7 desktop:col-start-6 desktop:gap-16">
            {groups.map((group) => (
              <section key={group.id} id={`${id}-${group.id}`} className="scroll-mt-[var(--anchor-offset)]">
                <h2 className="t-h3 text-background">{group.name}</h2>
                {group.description ? (
                  <p className="reading-measure t-body mt-3 text-background/70">
                    {group.description}
                  </p>
                ) : null}
                <DisclosureList
                  items={group.items}
                  idPrefix={`${id}-${group.id}`}
                  tone="wine"
                  className="mt-6"
                />
              </section>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
