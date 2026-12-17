import Link from "next/link";
import { ActionLink } from "@/components/shared/action-link";
import { SiteContainer } from "@/components/shared/site-container";
import { Image } from "@/components/ui/Image";
import type { ResolvedMedia } from "@/site-schema/runtime/resolve-media";
import type { ResolvedAction } from "@/site-schema/runtime/resolve-link";

export type FooterLink = { label: string; href: string };

export type FooterDetail = { title: string; lines: string[] };

export type FooterProps = {
  id: string;
  brandName: string;
  navLabel: string;
  image: ResolvedMedia;
  details: FooterDetail[];
  action: ResolvedAction;
  links: FooterLink[];
  legalLinks: FooterLink[];
  note: string;
};

export default function FooterView({
  id,
  brandName,
  navLabel,
  image,
  details,
  action,
  links,
  legalLinks,
  note,
}: FooterProps) {
  return (
    <footer
      id={id}
      data-codeforma-layout-slot="footer"
      className="bg-primary text-primary-foreground"
    >
      <SiteContainer className="pb-8 pt-12 tablet:pt-16 desktop:pt-24">
        <div className="text-center">
          <p className="font-heading text-[28px] leading-[1.05] tracking-[-0.01em] tablet:text-[40px] desktop:text-[64px]">
            {brandName}
          </p>
          <nav aria-label={navLabel} className="mt-3 tablet:mt-6">
            <ul className="grid grid-cols-2 justify-items-center gap-x-6 tablet:flex tablet:flex-wrap tablet:items-center tablet:justify-center tablet:gap-x-8 tablet:gap-y-1">
              {links.map((link) => (
                <li key={`${link.label}-${link.href}`}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-[44px] items-center font-body text-[16px] leading-[1.6] font-medium transition-colors duration-200 hover:underline hover:underline-offset-4 focus-visible:outline-primary-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-8 grid grid-cols-2 items-start gap-x-6 gap-y-8 text-center tablet:mt-12 tablet:grid-cols-3 tablet:gap-x-8 desktop:mt-20 desktop:flex desktop:flex-row desktop:items-start desktop:justify-center desktop:gap-40">
          {details[0] ? (
            <div className="flex flex-col items-center">
              <p className="t-eyebrow">{details[0].title}</p>
              <ul className="mt-2 space-y-1 font-body text-[14px] leading-[1.5] desktop:mt-3 desktop:text-[16px] desktop:leading-[1.6]">
                {details[0].lines.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className="order-3 col-span-2 flex flex-col items-center tablet:order-none tablet:col-span-1">
            <Image
              media={image}
              aria-hidden="true"
              className="hidden h-auto w-full max-w-[112px] object-contain tablet:block tablet:max-w-[128px] desktop:max-w-[256px]"
            />
            <div className="mt-0 flex w-full justify-center tablet:mt-5 desktop:mt-6">
              <ActionLink
                href={action.href}
                label={action.label}
                variant="inverse"
                className="w-full focus-visible:outline-primary-foreground tablet:w-auto"
              />
            </div>
          </div>

          {details[1] ? (
            <div className="order-2 flex flex-col items-center tablet:order-none">
              <p className="t-eyebrow">{details[1].title}</p>
              <ul className="mt-2 space-y-1 font-body text-[14px] leading-[1.5] desktop:mt-3 desktop:text-[16px] desktop:leading-[1.6]">
                {details[1].lines.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-primary-foreground/25 pt-6 tablet:mt-12 tablet:flex-row tablet:items-center tablet:justify-between tablet:pt-8 desktop:mt-16 desktop:gap-4 desktop:pt-8">
          <p className="font-body text-[12px] leading-[1.5] tablet:text-[13px] desktop:text-[13px] desktop:leading-[1.55]">
            {note}
          </p>
          <ul className="flex flex-wrap items-center gap-x-4 gap-y-1 tablet:gap-x-6">
            {legalLinks.map((link) => (
              <li key={`${link.label}-${link.href}`}>
                <Link
                  href={link.href}
                  className="inline-flex min-h-[44px] items-center font-body text-[12px] leading-[1.5] font-medium underline decoration-primary-foreground/40 underline-offset-4 transition-colors duration-200 hover:decoration-primary-foreground focus-visible:outline-primary-foreground tablet:text-[13px]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </SiteContainer>
    </footer>
  );
}
