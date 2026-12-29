import type { Metadata, Viewport } from "next";
import { Big_Shoulders, Geist_Mono, Instrument_Serif } from "next/font/google";

import { assetPath } from "@/lib/asset-path";
import { themeBootScript } from "@/lib/theme";

import "./globals.css";

const display = Big_Shoulders({
  subsets: ["latin"],
  variable: "--font-big-shoulders",
  display: "swap",
  axes: ["opsz"],
  // next/font has no metric overrides for this family; skip the fallback instead of warning.
  adjustFontFallback: false,
});

const serif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  display: "swap",
  weight: "400",
  style: ["normal", "italic"],
});

const mono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
const siteTitle = "James Mills Paquin | Business Analytics & Automation";
const socialDescription =
  "Selected work across analytics, automation, and application development.";
const socialCard = {
  url: assetPath("/assets/mills-paquin-social-card.png"),
  width: 1200,
  height: 686,
  alt: "Mills Paquin — Analytics, Automation, AI. Portfolio 2026.",
};

export const viewport: Viewport = {
  themeColor: "#ff8200",
};

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: siteTitle,
  description:
    "Portfolio of James Mills Paquin, a University of Tennessee Business Analytics student building data applications, automated workflows, and decision-support tools.",
  keywords: [
    "Mills Paquin",
    "business analytics",
    "automation",
    "Power Apps",
    "Python",
    "University of Tennessee",
  ],
  alternates: {
    canonical: assetPath("/"),
  },
  openGraph: {
    title: siteTitle,
    description: socialDescription,
    type: "website",
    url: assetPath("/"),
    siteName: "James Mills Paquin",
    images: [socialCard],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: socialDescription,
    images: [socialCard.url],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${serif.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
