import type { Metadata, Viewport } from "next";
import { Eczar, Kalam, Mukta_Vaani, Yatra_One } from "next/font/google";
import { site } from "@/config/site";
import "./globals.css";

/* Fonts by Indian type designers: Mukta Vaani (Gujarati + Latin), Eczar, Yatra One; Kalam for handwritten notes. */
const mukta = Mukta_Vaani({ variable: "--font-mukta", subsets: ["latin", "gujarati"], weight: ["400", "500", "600", "700"], display: "swap" });
const eczar = Eczar({ variable: "--font-eczar", subsets: ["latin"], display: "swap" });
const yatra = Yatra_One({ variable: "--font-yatra", subsets: ["latin"], weight: "400", display: "swap" });
const kalam = Kalam({ variable: "--font-kalam", subsets: ["latin"], weight: ["400", "700"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Tempo Traveller, Tours & Taxi in Dwarka`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    siteName: site.name,
    locale: site.locale,
    type: "website",
  },
  formatDetection: { telephone: true },
};

export const viewport: Viewport = {
  themeColor: "#7A1F1F",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${mukta.variable} ${eczar.variable} ${yatra.variable} ${kalam.variable}`}>
      <body className="flex min-h-screen flex-col">{children}</body>
    </html>
  );
}
