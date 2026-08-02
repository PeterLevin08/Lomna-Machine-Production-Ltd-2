import type { Metadata, Viewport } from "next";
import { Space_Grotesk, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

import { site } from "@/lib/site";

const space    = Space_Grotesk({ variable: "--font-space", subsets: ["latin"], display: "swap" });
const plexSans = IBM_Plex_Sans({ variable: "--font-plex", subsets: ["latin"], weight: ["400","500","600","700"], display: "swap" });
const plexMono = IBM_Plex_Mono({ variable: "--font-plexmono", subsets: ["latin"], weight: ["400","500","600"], display: "swap" });

const fontVars = [space.variable, plexSans.variable, plexMono.variable].join(" ");

export const metadata: Metadata = {
  metadataBase: new URL("https://lomnamachine.com"),
  title: {
    default: `${site.name} | Precision Machining & TSSA-Certified Fittings`,
    template: `%s | ${site.shortName} Machine Products`,
  },
  description: site.description,
  keywords: ["custom machine shop","precision machining","CNC machining Etobicoke","TSSA certified fittings","welded industrial fittings","Mississauga machine shop","custom machining GTA"],
  alternates: { canonical: "/" },
  openGraph: {
    title: `${site.name} | Precision Machining Since ${site.established}`,
    description: site.description,
    type: "website", locale: "en_CA", siteName: site.name,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: `${site.name} — precision-threaded industrial fittings` }],
  },
  twitter: { card: "summary_large_image", title: `${site.name} | Precision Machining Since ${site.established}`, description: site.description, images: ["/og.jpg"] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#0f2033", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${fontVars} h-full`}>
      <body className="flex min-h-full flex-col antialiased">
        {children}
      </body>
    </html>
  );
}
