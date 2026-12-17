import { Section } from "@/components/shared/section";
import { SiteContainer } from "@/components/shared/site-container";
import { Image } from "@/components/ui/Image";
import type { BoundImageMedia } from "@/components/ui/Image";

export type StoryBlock = {
  title: string;
  body: string;
};

export type StoryTeamMember = {
  name: string;
  role: string;
  image: BoundImageMedia;
};

export type StoryPageProps = {
  id: string;
  mark: string;
  introLine: string;
  title: string;
  blocks: StoryBlock[];
  featureImage: BoundImageMedia;
  kitchen: {
    title: string;
    description: string;
    image: BoundImageMedia;
  };
  team?: {
    title: string;
    intro?: string;
    members: StoryTeamMember[];
  };
  note?: string;
};

export default function StoryPageView({
  id,
  mark,
  introLine,
  title,
  blocks,
  featureImage,
  kitchen,
  team,
  note,
}: StoryPageProps) {
  const headingId = `${id}-heading`;

  return (
    <Section
      id={id}
      aria-labelledby={headingId}
      spacing="none"
      container="none"
      className="bg-background pb-[64px] text-foreground desktop:pb-[96px]"
    >
      <SiteContainer className="pt-[96px] desktop:pt-[120px]">
        <div className="grid-site items-end gap-y-[24px]">
          <div className="col-span-4 tablet:col-span-8 desktop:col-span-7">
            <h1 id={headingId} className="type-h1 text-primary">
              {title}
            </h1>
            <p className="type-lead mt-[16px] max-w-[720px] text-muted-foreground">
              {introLine}
            </p>
          </div>

          <div className="col-span-4 tablet:col-span-8 desktop:col-span-4 desktop:col-start-9 desktop:justify-self-end">
            <p className="type-h4 font-heading text-accent">{mark}</p>
          </div>
        </div>
      </SiteContainer>

      <SiteContainer className="mt-[32px] desktop:mt-[48px]">
        <Image
          media={featureImage}
          className="aspect-[4/3] w-full rounded-[16px] object-cover tablet:aspect-[16/9] desktop:aspect-[21/9]"
        />
      </SiteContainer>

      <SiteContainer className="mt-[64px] desktop:mt-[96px]">
        <ul className="border-t border-border">
          {blocks.map((block, index) => (
            <li
              key={`${id}-block-${index}`}
              className="grid-site gap-y-[12px] border-b border-border py-[32px] desktop:py-[48px]"
            >
              <h2 className="type-h3 col-span-4 text-primary tablet:col-span-8 desktop:col-span-4">
                {block.title}
              </h2>
              <p className="type-body col-span-4 max-w-[720px] text-muted-foreground tablet:col-span-8 desktop:col-span-7 desktop:col-start-6">
                {block.body}
              </p>
            </li>
          ))}
        </ul>
      </SiteContainer>

      <div
        className="mt-[64px] bg-primary text-primary-foreground desktop:mt-[96px]"
        data-header-tone="dark"
      >
        <SiteContainer className="py-[64px] desktop:py-[96px]">
          <div className="grid-site items-center gap-y-[32px]">
            <div className="col-span-4 tablet:col-span-8 desktop:col-span-6">
              <Image
                media={kitchen.image}
                className="aspect-[4/3] w-full rounded-[16px] object-cover"
              />
            </div>

            <div className="col-span-4 tablet:col-span-8 desktop:col-span-5 desktop:col-start-8">
              <h2 className="type-h2 text-primary-foreground">{kitchen.title}</h2>
              <p className="type-lead mt-[16px] max-w-[46ch] text-primary-foreground/85">
                {kitchen.description}
              </p>
            </div>
          </div>
        </SiteContainer>
      </div>

      {team ? (
        <SiteContainer className="mt-[64px] desktop:mt-[96px]">
          <h2 className="type-h2 text-primary">{team.title}</h2>
          {team.intro ? (
            <p className="type-lead mt-[16px] max-w-[720px] text-muted-foreground">
              {team.intro}
            </p>
          ) : null}
          <ul className="mt-[32px] grid grid-cols-1 gap-[16px] tablet:grid-cols-3 tablet:gap-[24px] desktop:mt-[48px]">
            {team.members.map((member, index) => (
              <li key={`${id}-member-${index}`}>
                <Image
                  media={member.image}
                  className="aspect-[4/5] w-full rounded-[12px] object-cover"
                />
                <h3 className="type-h5 mt-[16px] text-primary">{member.name}</h3>
                <p className="type-small mt-[4px] text-muted-foreground">{member.role}</p>
              </li>
            ))}
          </ul>
        </SiteContainer>
      ) : null}

      {note ? (
        <SiteContainer
          className={team ? "mt-[32px] desktop:mt-[48px]" : "mt-[64px] desktop:mt-[96px]"}
        >
          <p className="type-caption max-w-[720px] text-muted-foreground">{note}</p>
        </SiteContainer>
      ) : null}
    </Section>
  );
}
