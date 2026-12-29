import type { Metadata, Viewport } from "next";
import { DM_Sans, Montserrat } from "next/font/google";
import type { ReactNode } from "react";
import { site } from "@/content/site";
import "../globals.css";

// Mêmes polices que le reste du site.
const heading = Montserrat({ subsets: ["latin"], variable: "--font-heading", display: "swap" });
const body = DM_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  formatDetection: { telephone: false, email: false, address: false },
  // Pages réservées aux personnes qui ont une carte : pas dans Google.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

/** Pages ouvertes par les cartes de visite : sans menu ni pied de page. */
export default function CarteLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" className={`${heading.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
