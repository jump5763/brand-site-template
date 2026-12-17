import type { BoundImageMedia } from "@/components/ui/Image";
import { MediaFrame } from "@/components/shared/media-frame";
import { Section } from "@/components/shared/section";

export type StoryTeamProps = {
  id: string;
  title: string;
  description: string;
  members: { name: string; role: string; image: BoundImageMedia }[];
};

export default function StoryTeamView({ id, title, description, members }: StoryTeamProps) {
  return (
    <Section id={id} container="none" className="bg-muted">
      <div className="container-site">
        <div className="mx-auto flex max-w-[760px] flex-col items-center text-center">
          <h2 className="t-h2 text-foreground">{title}</h2>
          <p className="reading-measure t-lead mt-5 text-muted-foreground">
            {description}
          </p>
        </div>

        <ul className="mt-12 grid gap-8 tablet:grid-cols-2 desktop:mt-16 desktop:grid-cols-3 desktop:gap-8">
          {members.map((member) => (
            <li
              key={member.name}
              className="flex flex-col rounded-panel-lg border border-primary/12 bg-background p-4 tablet:p-6"
            >
              <MediaFrame
                media={member.image}
                frameClassName="rounded-panel"
                imageClassName="aspect-[4/5]"
                sizes="(min-width: 1280px) 30vw, (min-width: 768px) 44vw, 88vw"
              />
              <div className="px-1 pb-1 pt-5">
                <h3 className="t-h4 text-foreground">{member.name}</h3>
                <p className="t-body-sm mt-1.5 text-muted-foreground">
                  {member.role}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
