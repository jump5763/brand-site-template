import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteContainer } from "@/components/shared/site-container";

export type FooterMainProps = {
  id: string;
  brandName: string;
  navTitle: string;
  contactTitle: string;
  socialTitle: string;
  phone: string;
  email: string;
  addressLines: string[];
  hoursSummary: string;
  copyright: string;
  links: { label: string; href: string }[];
  social: { label: string; href: string }[];
  legalLinks: { label: string; href: string }[];
  poweredBy: { label: string; href: string };
};

function OptionalLink({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={className} target="_blank" rel="noreferrer noopener">
      {children}
    </a>
  );
}

export default function FooterMainView({
  id,
  brandName,
  navTitle,
  contactTitle,
  socialTitle,
  phone,
  email,
  addressLines,
  hoursSummary,
  copyright,
  links,
  social,
  legalLinks,
  poweredBy,
}: FooterMainProps) {
  return (
    <footer
      id={id}
      data-codeforma-layout-slot="footer"
      className="relative bg-muted text-foreground"
    >
      <SiteContainer className="py-[calc(var(--section-space-y)/2)]">
        {/* One twelve-column grid at every width. Mobile pairs the two link
            groups so the footer stops being four stacked blocks of 44px rows;
            tablet lays all three groups in a row; desktop gives the wordmark its
            own four columns and narrows the groups to match. */}
        <div className="grid grid-cols-12 gap-x-3 gap-y-8 tablet:gap-x-4 desktop:gap-x-6">
          <div className="col-span-12 desktop:col-span-4">
            <p className="font-heading t-h2 leading-none break-words">{brandName}</p>
          </div>

          <nav
            aria-labelledby={`${id}-nav-label`}
            className="order-1 col-span-6 min-w-0 tablet:order-none tablet:col-span-3"
          >
            <p id={`${id}-nav-label`} className="t-eyebrow text-foreground/60">
              {navTitle}
            </p>
            <ul className="mt-3 flex flex-col">
              {links.map((link) => (
                <li key={`${link.label}-${link.href}`}>
                  <OptionalLink
                    href={link.href}
                    className="inline-flex min-h-11 items-center t-body underline-offset-[6px] transition-opacity duration-200 hover:underline hover:opacity-80 desktop:min-h-9"
                  >
                    {link.label}
                  </OptionalLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="order-3 col-span-12 min-w-0 tablet:order-none tablet:col-span-5 desktop:col-span-3">
            <p className="t-eyebrow text-foreground/60">{contactTitle}</p>
            <div className="t-body mt-3 text-foreground/75">
              <a
                href={`tel:${phone.replace(/[^+\d]/g, "")}`}
                className="inline-flex min-h-11 items-center underline underline-offset-[6px] decoration-[1.5px] tablet:min-h-9"
              >
                {phone}
              </a>
              <a
                href={`mailto:${email}`}
                className="flex min-h-11 items-center break-words underline underline-offset-[6px] decoration-[1.5px] tablet:min-h-9"
              >
                {email}
              </a>
              <address className="mt-2 not-italic">
                {addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
              <p className="mt-2">{hoursSummary}</p>
            </div>
          </div>

          <div className="order-2 col-span-6 min-w-0 tablet:order-none tablet:col-span-4 desktop:col-span-2">
            <p className="t-eyebrow text-foreground/60">{socialTitle}</p>
            <ul className="mt-3 flex flex-col" aria-label={socialTitle}>
              {social.map((link) => (
                <li key={`${link.label}-${link.href}`}>
                  <OptionalLink
                    href={link.href}
                    className="inline-flex min-h-11 items-center gap-1.5 t-body underline-offset-[6px] transition-opacity duration-200 hover:underline hover:opacity-80 desktop:min-h-9"
                  >
                    {link.label}
                    <ArrowUpRight aria-hidden="true" strokeWidth={1.5} className="size-3.5 shrink-0" />
                  </OptionalLink>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Mobile stacks the legal line as a 24px-radius block with 44px tap
            rows; from tablet up the same items fold into one centred pill. */}
        <div className="mt-8 rounded-panel bg-primary px-6 py-5 text-primary-foreground tablet:mt-12 tablet:rounded-full tablet:px-8 tablet:py-4">
          <div className="flex flex-col gap-2 t-body-sm tablet:flex-row tablet:flex-wrap tablet:items-center tablet:justify-center tablet:gap-x-4 tablet:gap-y-1 tablet:text-center">
            <p>{copyright}</p>
            <div className="flex flex-wrap items-center gap-x-5 tablet:contents">
              {legalLinks.map((link) => (
                <OptionalLink
                  key={`${link.label}-${link.href}`}
                  href={link.href}
                  className="inline-flex min-h-11 items-center underline underline-offset-[6px] decoration-1 transition-opacity duration-200 hover:opacity-80 tablet:min-h-0"
                >
                  {link.label}
                </OptionalLink>
              ))}
              <OptionalLink
                href={poweredBy.href}
                className="inline-flex min-h-11 items-center gap-1 underline underline-offset-[6px] decoration-1 transition-opacity duration-200 hover:opacity-80 tablet:min-h-0"
              >
                {poweredBy.label}
                <ArrowUpRight aria-hidden="true" strokeWidth={1.5} className="size-3.5 shrink-0" />
              </OptionalLink>
            </div>
          </div>
        </div>
      </SiteContainer>
    </footer>
  );
}
