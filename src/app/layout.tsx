import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import type { ReactNode } from "react";
import { JsonLd } from "@/components/JsonLd";
import { Providers } from "@/components/Providers";
import { PublicShell } from "@/components/PublicShell";
import { asset } from "@/lib/config";
import { businessJsonLd, placeText, SEO, SITE_ROOT, websiteJsonLd } from "@/lib/seo";
import "./globals.css";

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

const title = `${SEO.brand} – Home-made Andhra Pickles & Telugu Sweets, ${SEO.nearTown}`;
const description =
  `${SEO.brand}: home-made village pickles (avakaya, gongura, tomato), Telugu sweets and podis from ` +
  `${placeText()}. See photos, packs and prices, then order on WhatsApp.`;

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_ROOT}/`),
  title: { default: title, template: `%s | ${SEO.brand}` },
  description,
  applicationName: SEO.brand,
  keywords: [
    SEO.brand,
    "home made pickles",
    "homemade pickles Bhimavaram",
    "village made pickles",
    "Andhra pickles",
    "Godavari pickles",
    "avakaya pickle",
    "gongura pickle",
    "Telugu sweets",
    "ariselu",
    "sunnundalu",
    "Andhra home foods",
    "West Godavari home foods",
    "ఆవకాయ పచ్చడి",
    "గోంగూర పచ్చడి",
    "ఇంటి పచ్చళ్ళు",
  ],
  alternates: { canonical: "./" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  icons: { icon: asset("/favicon.svg") },
  openGraph: { type: "website", siteName: SEO.brand, locale: "en_IN", title, description },
  twitter: { card: "summary_large_image", title, description },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#8c2f23",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={`${fraunces.variable} ${inter.variable}`}>
      <body>
        <JsonLd data={businessJsonLd()} />
        <JsonLd data={websiteJsonLd()} />
        <Providers>
          <PublicShell>{children}</PublicShell>
        </Providers>
      </body>
    </html>
  );
}
