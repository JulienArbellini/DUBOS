import type { Metadata } from "next";
import { Bricolage_Grotesque, Literata } from "next/font/google";
import { draftMode } from "next/headers";
import "./globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getContactSettings, getGlobalSettings } from "@/lib/content";
import { SITE_BASE_URL } from "@/lib/site-routes";

const headingFont = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const bodyFont = Literata({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_BASE_URL),
  title: {
    default: "Antoine Dubos | Musique",
    template: "%s | Antoine Dubos",
  },
  description:
    "Site personnel d'Antoine Dubos, compositeur, arrangeur et pianiste.",
  openGraph: {
    title: "Antoine Dubos | Musique",
    description:
      "Site personnel d'Antoine Dubos, compositeur, arrangeur et pianiste.",
    type: "website",
    url: SITE_BASE_URL,
    siteName: "Antoine Dubos",
  },
  alternates: {
    canonical: SITE_BASE_URL,
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const preview = (await draftMode()).isEnabled;
  const [settings, contact] = await Promise.all([
    getGlobalSettings(preview),
    getContactSettings(preview),
  ]);

  return (
    <html lang="fr">
      <body className={`${headingFont.variable} ${bodyFont.variable}`}>
        <div className="site-shell">
          <SiteHeader settings={settings} preview={preview} />
          <main>{children}</main>
          <SiteFooter contact={contact} />
        </div>
      </body>
    </html>
  );
}
