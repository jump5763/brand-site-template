import { ArrowLink } from "@/components/shared/arrow-link";
import {
  LocationExplorer,
  type ExplorerLocation,
  type ExplorerMap,
} from "@/components/shared/location-explorer";
import { Section } from "@/components/shared/section";

export type LocationPreviewProps = {
  id: string;
  title: string[];
  intro: string;
  action: { label: string; href: string };
  initialLocationId?: string;
  map: ExplorerMap;
  locations: ExplorerLocation[];
};

export default function LocationPreviewView({
  id,
  title,
  intro,
  action,
  initialLocationId,
  map,
  locations,
}: LocationPreviewProps) {
  const headingId = `${id}-heading`;

  return (
    <Section
      id={id}
      aria-labelledby={headingId}
      spacing="standard"
      className="bg-secondary/40 desktop:flex desktop:h-[calc(100dvh_-_var(--site-header-h))] desktop:flex-col desktop:overflow-hidden desktop:py-10"
      containerClassName="desktop:flex desktop:min-h-0 desktop:flex-1 desktop:flex-col"
    >
      <div className="grid gap-6 desktop:shrink-0 desktop:grid-cols-[0.8fr_1.2fr] desktop:items-end">
        <h2
          id={headingId}
          className="t-h2 max-w-[18ch]"
        >
          {title.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h2>
        <div className="desktop:max-w-[38ch] desktop:justify-self-end desktop:text-right">
          <p className="t-body-lg text-foreground/65">
            {intro}
          </p>
          <ArrowLink href={action.href} align="end" className="mt-5 desktop:ml-auto">
            {action.label}
          </ArrowLink>
        </div>
      </div>

      <div className="mt-10 desktop:mt-8 desktop:min-h-0 desktop:flex-1">
        <LocationExplorer
          idPrefix={id}
          locations={locations}
          map={map}
          detail="preview"
          initialLocationId={initialLocationId}
        />
      </div>
    </Section>
  );
}
