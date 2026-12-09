import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://living-smart.pl"),
  title: {
    default: "Living Smart | Inteligentny dom przyszłości",
    template: "%s | Living Smart"
  },
  description:
    "Projektujemy i wdrażamy systemy Smart Home, automatykę budynkową, KNX, Loxone, Control4, monitoring, alarmy, rolety, audio multiroom i zarządzanie energią.",
  keywords: [
    "smart home",
    "automatyka budynkowa",
    "inteligentny dom",
    "KNX",
    "Loxone",
    "Control4",
    "monitoring CCTV",
    "multiroom audio",
    "Living Smart"
  ],
  openGraph: {
    title: "Living Smart | Inteligentny dom przyszłości",
    description:
      "Nowoczesne systemy Smart Home dla domów, apartamentów i biur.",
    url: "https://living-smart.pl",
    siteName: "Living Smart",
    images: [
      {
        url: "/images/hero-smart-home.png",
        width: 1600,
        height: 900,
        alt: "Luksusowe inteligentne wnętrze z automatyką Living Smart"
      }
    ],
    locale: "pl_PL",
    type: "website"
  },
  alternates: {
    canonical: "https://living-smart.pl"
  },
  robots: {
    index: true,
    follow: true
  }
};

export const viewport: Viewport = {
  themeColor: "#0B0B0D",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="pl" className="scroll-smooth">
      <body>{children}</body>
    </html>
  );
}
