import { Mail, Phone } from "lucide-react";
import { CapsuleLink, TextLink } from "@/components/shared/capsule-link";
import { Section } from "@/components/shared/section";
import { Sticker } from "@/components/shared/sticker";

export type FaqContactProps = {
  id: string;
  title: string;
  body: string;
  email: string;
  phone: string;
  note: string;
};

export default function FaqContactView({ id, title, body, email, phone, note }: FaqContactProps) {
  return (
    <Section id={id} container="none" className="bg-muted">
      <div className="container-site">
        <div className="relative overflow-hidden rounded-panel-lg border border-primary/12 bg-background px-6 py-12 tablet:px-12 tablet:py-12 desktop:px-16">
          <div className="grid gap-8 desktop:grid-cols-12 desktop:items-center desktop:gap-12">
            <div className="desktop:col-span-7">
              <h2 className="t-h2 text-foreground">{title}</h2>
              <p className="reading-measure t-lead mt-5 text-muted-foreground">
                {body}
              </p>
            </div>

            <div className="desktop:col-span-5">
              <div className="flex flex-wrap items-center gap-4">
                <CapsuleLink href={`tel:${phone.replace(/[^+\d]/g, "")}`}>
                  <Phone aria-hidden="true" strokeWidth={1.5} className="size-4" />
                  {phone}
                </CapsuleLink>
                <TextLink href={`mailto:${email}`}>
                  <Mail aria-hidden="true" strokeWidth={1.5} className="size-4" />
                  {email}
                </TextLink>
              </div>
              <p className="t-body-sm mt-5 text-muted-foreground">{note}</p>
            </div>
          </div>

          <Sticker
            icon="drumstick"
            tone="sky"
            size="md"
            rotate={-12}
            className="absolute -right-3 -top-4 hidden desktop:grid"
          />
        </div>
      </div>
    </Section>
  );
}
