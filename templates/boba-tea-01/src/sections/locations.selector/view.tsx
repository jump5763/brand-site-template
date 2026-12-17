import { BranchExplorer, type BranchRecord, type BranchExplorerLabels } from "@/components/shared/branch-explorer";
import { Section } from "@/components/shared/section";

export type LocationsSelectorProps = {
  id: string;
  title: string;
  description: string;
  labels: BranchExplorerLabels;
  allLocations: { label: string; href: string };
  branches: BranchRecord[];
};

export default function LocationsSelectorView({
  id,
  title,
  description,
  labels,
  allLocations,
  branches,
}: LocationsSelectorProps) {
  return (
    <Section id={id} container="none" className="bg-background">
      <div className="container-site">
        <div className="flex flex-col gap-6 tablet:flex-row tablet:items-end tablet:justify-between tablet:gap-12">
          <div>
            <h2 className="t-h2 max-w-[22ch] text-foreground">{title}</h2>
          </div>
          <p className="reading-measure t-body text-muted-foreground tablet:max-w-[44ch]">
            {description}
          </p>
        </div>

        <BranchExplorer
          branches={branches}
          labels={labels}
          allLocations={allLocations}
          className="mt-12"
        />
      </div>
    </Section>
  );
}
