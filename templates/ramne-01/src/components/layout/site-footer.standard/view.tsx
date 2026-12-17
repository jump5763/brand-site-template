import Link from "next/link";
import { Network } from "lucide-react";

import { SiteContainer } from "@/components/shared/site-container";
import { Image, type BoundImageMedia } from "@/components/ui/Image";

type FooterLink = { label: string; href: string };
type FooterGroup = {
  heading: string;
  side: "left" | "right";
  lines: string[];
  links: FooterLink[];
};

export type SiteFooterProps = {
  id: string;
  wordmark: string;
  groups: FooterGroup[];
  legal: { copyright: string; links: FooterLink[] };
  attribution?: { label: string; href: string; mark?: BoundImageMedia };
};

const linkClass =
  "inline-flex min-h-11 items-center t-body-sm text-background/75 underline-offset-4 transition-colors hover:text-background hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-background tablet:min-h-0";

function Group({ group }: { group: FooterGroup }) {
  return (
    <div>
      <h2 className="t-h6 text-soft-inverse">
        {group.heading}
      </h2>
      <ul className="mt-4 space-y-2">
        {group.links.map((link) => (
          <li key={link.href + link.label}>
            {/^https?:\/\//.test(link.href) ? (
              <a
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className={linkClass}
              >
                {link.label}
              </a>
            ) : (
              <Link href={link.href} className={linkClass}>
                {link.label}
              </Link>
            )}
          </li>
        ))}
        {group.lines.map((line) => (
          <li key={line} className="t-body-sm text-background/60">
            {line}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function SiteFooterView({
  id,
  wordmark,
  groups,
  legal,
  attribution,
}: SiteFooterProps) {
  const left = groups.filter((group) => group.side === "left");
  const right = groups.filter((group) => group.side === "right");

  return (
    <footer
      id={id}
      data-codeforma-layout-slot="footer"
      className="bg-foreground text-background"
    >
      <SiteContainer className="pb-8 pt-14 desktop:pb-10 desktop:pt-20">
        <div className="grid gap-10 tablet:grid-cols-2 tablet:gap-12 desktop:gap-24">
          <div className="grid grid-cols-2 gap-x-6 gap-y-8">
            {left.map((group) => (
              <Group key={group.heading} group={group} />
            ))}
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-8 desktop:justify-items-end desktop:text-right">
            {right.map((group) => (
              <Group key={group.heading} group={group} />
            ))}
          </div>
        </div>

        <div className="mt-10 desktop:mt-14">
          <p className="text-center whitespace-nowrap font-heading text-[min(11vw,110px)] uppercase leading-[0.84] tracking-[-0.035em] text-background">
            {wordmark}
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-5 border-t border-background/20 pt-5 desktop:mt-10 desktop:flex-row desktop:items-start desktop:justify-between desktop:gap-10">
          <p className="t-eyebrow text-background/55">
            {legal.copyright}
          </p>
          <div className="flex flex-col gap-3 desktop:flex-row desktop:items-center desktop:gap-x-5">
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {legal.links.map((link) => (
                <li key={link.href + link.label}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-11 items-center t-eyebrow text-background/55 underline-offset-4 transition-colors hover:text-background hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-background tablet:min-h-0"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            {attribution ? (
              <a
                href={attribution.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center gap-2 t-eyebrow text-background/55 underline-offset-4 transition-colors hover:text-background hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-background tablet:min-h-0"
              >
                {attribution.mark ? (
                  <span aria-hidden="true" className="shrink-0">
                    <Image
                      media={attribution.mark}
                      className="h-4 w-auto shrink-0 object-contain"
                    />
                  </span>
                ) : (
                  <Network
                    aria-hidden="true"
                    strokeWidth={1.5}
                    className="size-3.5 shrink-0"
                  />
                )}
                {attribution.label}
              </a>
            ) : null}
          </div>
        </div>
      </SiteContainer>
    </footer>
  );
}
