import type { Metadata } from "next";
import { Bricolage_Grotesque, Gloock } from "next/font/google";
import { nomComplet, site, siteUrl } from "@/content/site";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

// Réservée au nom, en haut de page.
const gloock = Gloock({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-gloock",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: { default: nomComplet, template: `%s | ${nomComplet}` },
  description: site.phrase,
  openGraph: {
    title: nomComplet,
    description: site.phrase,
    locale: "fr_FR",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

// Applique le thème choisi (ou celui du système) avant le premier rendu, sans flash.
const themeInitScript = `(function(){var t;try{t=localStorage.getItem('theme')}catch(e){}if(t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches){document.documentElement.classList.add('dark')}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      suppressHydrationWarning
      className={`${bricolage.variable} ${gloock.variable} antialiased`}
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        {children}
      </body>
    </html>
  );
}
