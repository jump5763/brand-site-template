import Link from "next/link";

import { BurgerGlyph } from "@/components/shared/burger-glyph";
import { SiteContainer } from "@/components/shared/site-container";

export type FooterLink = { label: string; href: string };

export type FooterMetaLink = { label: string; href: string; newTab: boolean };

export type FooterWordmarkProps = {
  id: string;
  brandName: string;
  description: string;
  columns: { title: string; links: FooterLink[] }[];
  visit: { title: string; lines: string[] };
  social: FooterLink[];
  copyright: string;
  meta: FooterMetaLink[];
};

// Each half of the loop repeats the wordmark this many times so it always
// stays wider than the viewport, which keeps the -50% seam invisible.
const wordmarkRepeats = 4;

export default function FooterWordmarkView({
  id,
  brandName,
  description,
  columns,
  visit,
  social,
  copyright,
  meta,
}: FooterWordmarkProps) {
  const wordmarkItems = Array.from({ length: wordmarkRepeats }, () => brandName);

  return (
    <footer
      id={id}
      data-codeforma-layout-slot="footer"
      className="bg-secondary text-secondary-foreground"
    >
      <div className="overflow-hidden py-[12px]">
        <p className="sr-only">{brandName}</p>
        <div
          aria-hidden="true"
          className="flex w-max animate-marquee items-center whitespace-nowrap motion-reduce:animate-none"
        >
          {[0, 1].map((copyIndex) => (
            <div key={copyIndex} className="flex shrink-0 items-center">
              {wordmarkItems.map((item, index) => (
                <span key={index} className="flex shrink-0 items-center">
                  <span className="type-h1 font-heading uppercase leading-none text-primary">
                    {item}
                  </span>
                  <BurgerGlyph className="mx-[24px] size-[28px] shrink-0 text-primary desktop:size-[32px]" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <SiteContainer className="pt-[48px] desktop:pt-[64px]">
        <div className="grid-site gap-y-[32px]">
          <div className="col-span-4 tablet:col-span-8 desktop:col-span-6">
            <Link
              href="/"
              className="type-h4 font-heading uppercase leading-none text-primary"
            >
              {brandName}
            </Link>
            <p className="type-small mt-[16px] max-w-[42ch] text-secondary-foreground/80">
              {description}
            </p>
          </div>

          <div className="col-span-4 tablet:col-span-4 desktop:col-span-2">
            {columns.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <p className="t-eyebrow text-primary">{column.title}</p>
                <ul className="mt-[16px] flex flex-col gap-[8px]">
                  {column.links.map((link) => (
                    <li key={`${column.title}-${link.href}`}>
                      <Link
                        href={link.href}
                        className="type-body rounded-sm underline decoration-1 underline-offset-4 transition-colors duration-200 hover:decoration-2"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          <div className="col-span-4 tablet:col-span-4 desktop:col-span-2">
            <p className="t-eyebrow text-primary">Follow</p>
            <ul className="mt-[16px] flex flex-col gap-[8px]">
              {social.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="type-body rounded-sm underline decoration-1 underline-offset-4 transition-colors duration-200 hover:decoration-2"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-4 tablet:col-span-8 desktop:col-span-2">
            <p className="t-eyebrow text-primary">{visit.title}</p>
            <ul className="type-small mt-[16px] flex flex-col gap-[8px] text-secondary-foreground/85">
              {visit.lines.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-[48px] grid-site items-center gap-y-[8px] border-t border-primary/15 py-[24px]">
          <p className="type-caption col-span-4 text-secondary-foreground/75 tablet:col-span-4 desktop:col-span-6">
            {copyright}
          </p>
          <ul className="col-span-4 flex flex-wrap items-center gap-x-[16px] gap-y-[8px] tablet:col-span-4 desktop:col-span-6 desktop:justify-end">
            {meta.map((link) => (
              <li key={link.href}>
                {link.newTab ? (
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="type-caption rounded-sm text-secondary-foreground/75 underline decoration-1 underline-offset-4 transition-colors duration-200 hover:decoration-2"
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link
                    href={link.href}
                    className="type-caption rounded-sm text-secondary-foreground/75 underline decoration-1 underline-offset-4 transition-colors duration-200 hover:decoration-2"
                  >
                    {link.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      </SiteContainer>
    </footer>
  );
}
