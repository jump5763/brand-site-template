import {
  LocationExplorer,
  type ExplorerLocation,
  type ExplorerMap,
} from "@/components/shared/location-explorer";
import { Section } from "@/components/shared/section";

export type LocationDirectoryProps = {
  id: string;
  title: string[];
  intro: string;
  regionLabel: string;
  map: ExplorerMap;
  locations: ExplorerLocation[];
};

export default function LocationDirectoryView({
  id,
  title,
  intro,
  regionLabel,
  map,
  locations,
}: LocationDirectoryProps) {
  const headingId = `${id}-heading`;
  const count = String(locations.length).padStart(2, "0");

  return (
    <Section
      id={id}
      aria-labelledby={headingId}
      spacing="standard"
      className="bg-background desktop:flex desktop:h-[calc(100dvh_-_var(--site-header-h))] desktop:flex-col desktop:overflow-hidden desktop:py-10"
      containerClassName="desktop:flex desktop:min-h-0 desktop:flex-1 desktop:flex-col"
    >
      <div className="grid gap-6 desktop:shrink-0 desktop:grid-cols-[0.8fr_1.2fr] desktop:items-end">
        <div>
          <h1 id={headingId} className="t-h1">
            {title.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>
          <p className="mt-6 t-eyebrow text-primary">
            {count} locations · {regionLabel}
          </p>
        </div>
        <p className="max-w-[46ch] t-body-lg text-foreground/65 desktop:justify-self-end">
          {intro}
        </p>
      </div>

      <div className="mt-10 desktop:mt-8 desktop:min-h-0 desktop:flex-1">
        <LocationExplorer
          idPrefix={id}
          locations={locations}
          map={map}
          detail="full"
        />
      </div>
    </Section>
  );
}
