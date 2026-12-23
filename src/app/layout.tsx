import type { Metadata, Viewport } from "next";
import { Barlow, Mukta_Vaani } from "next/font/google";
import { site } from "@/config/site";
import "./globals.css";

/* Barlow for English; Mukta Vaani covers the Gujarati text. */
const barlow = Barlow({ variable: "--font-barlow", subsets: ["latin"], weight: ["400", "500", "600", "700"], display: "swap" });
const mukta = Mukta_Vaani({ variable: "--font-mukta", subsets: ["gujarati"], weight: ["400", "600"], display: "swap" });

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
  themeColor: "#17315B",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${barlow.variable} ${mukta.variable}`}>
      <body className="flex min-h-screen flex-col">{children}</body>
    </html>
  );
}
