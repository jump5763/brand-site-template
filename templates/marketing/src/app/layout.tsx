import { loadSiteSchema } from "@/site-schema/runtime/load-site";
import { themeToCssVariables } from "@/site-schema/runtime/apply-theme";
import { SiteLayout } from "@/site-schema/runtime/render-layout";
import "./globals.css";

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const site = await loadSiteSchema();
  return (
    <html lang="en">
      <body
        style={themeToCssVariables(site.theme)}
        className="bg-background font-sans text-foreground antialiased"
      >
        <SiteLayout site={site}>{children}</SiteLayout>
      </body>
    </html>
  );
}
