import { CapsuleLink } from "@/components/shared/capsule-link";
import { ScallopedPanel } from "@/components/shared/scalloped-panel";
import { Section } from "@/components/shared/section";

export type HomeStoryPreviewProps = {
  id: string;
  titleLines: string[];
  body: string;
  action: { label: string; href: string };
};

export default function HomeStoryPreviewView({
  id,
  titleLines,
  body,
  action,
}: HomeStoryPreviewProps) {
  return (
    <Section id={id} container="none" className="bg-primary">
      <div className="container-site">
        <div className="mx-auto flex max-w-[880px] flex-col items-center text-center">
          <h2 className="t-h2 text-secondary">
            {titleLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h2>
        </div>

        <div className="relative mx-auto mt-12 max-w-[1040px] tablet:mt-16">
          <ScallopedPanel
            tone="cream"
            edges="both"
            innerClassName="px-6 pb-12 pt-16 text-center tablet:px-16 tablet:pb-16 tablet:pt-20"
          >
            <p className="mx-auto max-w-[56ch] t-lead text-primary/80">
              {body}
            </p>
            <div className="mt-10 flex justify-center">
              <CapsuleLink href={action.href} showArrow className="focus-visible:outline-primary">
                {action.label}
              </CapsuleLink>
            </div>
          </ScallopedPanel>
        </div>
      </div>
    </Section>
  );
}
