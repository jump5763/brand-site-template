import { BranchExplorer, type BranchRecord, type BranchExplorerLabels } from "@/components/shared/branch-explorer";
import { Section } from "@/components/shared/section";

export type LocationsDirectoryProps = {
  id: string;
  title: string;
  description: string;
  labels: BranchExplorerLabels;
  branches: BranchRecord[];
};

export default function LocationsDirectoryView({
  id,
  title,
  description,
  labels,
  branches,
}: LocationsDirectoryProps) {
  return (
    <Section id={id} container="none" className="bg-background">
      <div className="container-site">
        <div className="grid gap-6 desktop:grid-cols-12 desktop:items-end desktop:gap-8">
          <h2 className="t-h2 text-foreground desktop:col-span-5">{title}</h2>
          <p className="reading-measure t-body text-muted-foreground desktop:col-span-6 desktop:col-start-7">
            {description}
          </p>
        </div>

        <BranchExplorer
          branches={branches}
          labels={labels}
          className="mt-12 desktop:mt-16"
        />
      </div>
    </Section>
  );
}
