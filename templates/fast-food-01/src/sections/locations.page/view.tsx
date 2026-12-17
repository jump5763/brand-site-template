import { Section } from "@/components/shared/section";
import { SiteContainer } from "@/components/shared/site-container";
import BranchExplorer, { type DirectoryBranch } from "./branch-explorer";

export type LocationsPageProps = {
  id: string;
  title: string;
  intro: string;
  note?: string;
  branches: DirectoryBranch[];
};

export default function LocationsPageView({
  id,
  title,
  intro,
  note,
  branches,
}: LocationsPageProps) {
  const headingId = `${id}-heading`;

  return (
    <Section
      id={id}
      aria-labelledby={headingId}
      spacing="none"
      container="none"
      className="bg-background text-foreground"
    >
      <SiteContainer className="pt-[96px] desktop:pt-[112px]">
        <h1 id={headingId} className="type-h2 text-primary">
          {title}
        </h1>
        <p className="type-body mt-[8px] max-w-[720px] text-muted-foreground">{intro}</p>
      </SiteContainer>

      <SiteContainer className="mt-[24px] desktop:mt-[32px]">
        <BranchExplorer branches={branches} />
      </SiteContainer>

      {note ? (
        <SiteContainer className="mt-[16px] pb-[48px] desktop:mt-[24px] desktop:pb-[64px]">
          <p className="type-caption max-w-[720px] text-muted-foreground">{note}</p>
        </SiteContainer>
      ) : null}
    </Section>
  );
}
