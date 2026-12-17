import { Section } from "@/components/shared/section";

export type TeamMember = {
  id: string;
  name: string;
  role: string;
  note?: string;
};

export type TeamProps = {
  id: string;
  title: string;
  intro: string;
  members: TeamMember[];
};

export default function TeamView({ id, title, intro, members }: TeamProps) {
  const headingId = `${id}-heading`;
  return (
    <Section id={id} aria-labelledby={headingId}>
      <div className="grid-site gap-y-10">
        <div className="col-span-4 tablet:col-span-8 desktop:col-span-4">
          <h2 id={headingId} className="t-section-title max-w-[16ch] text-primary">
            {title}
          </h2>
          <p className="mt-4 max-w-[38ch] font-body text-[18px] leading-[1.6] text-foreground">
            {intro}
          </p>
        </div>
        <ul className="col-span-4 grid gap-y-8 tablet:col-span-8 tablet:grid-cols-3 tablet:gap-6 desktop:col-span-7 desktop:col-start-6 desktop:gap-8">
          {members.map((member) => (
            <li
              key={member.id}
              className="flex h-full flex-col border-t border-primary/25 pt-4"
            >
              <p className="t-eyebrow text-primary">{member.role}</p>
              <h3 className="t-card-title mt-2 text-primary">{member.name}</h3>
              {member.note ? (
                <p className="mt-3 font-body text-[16px] leading-[1.6] text-foreground">
                  {member.note}
                </p>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
