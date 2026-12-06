import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import type { ReactNode } from "react";
import { Providers } from "@/components/Providers";
import { PublicShell } from "@/components/PublicShell";
import { SNAPSHOT } from "@/lib/snapshot";
import { asset, BASE_PATH, SITE_URL } from "@/lib/config";
import "./globals.css";

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

const name = "Dhanvitha Homefoods";
const title = `${name} – Homemade Andhra Pickles & Telugu Sweets`;
const description =
  `${name} – homemade Andhra pickles, Telugu sweets and traditional Godavari foods. ` +
  `Browse our catalogue and order on WhatsApp.`;
const siteUrl = `${SITE_URL}${BASE_PATH}/`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s | ${name}` },
  description,
  keywords: [
    "Dhanvitha Homefoods",
    "homemade pickles",
    "home made pickles",
    "Andhra pickles",
    "Telugu sweets",
    "Godavari foods",
    "Godavari pickles",
    "Andhra home foods",
    "traditional Telugu foods",
  ],
  alternates: { canonical: "./" },
  robots: { index: true, follow: true },
  icons: { icon: asset("/favicon.svg") },
  openGraph: {
    type: "website",
    siteName: name,
    locale: "en_IN",
    title,
    description,
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#8c2f23",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Store",
  name,
  description,
  url: siteUrl,
  image: `${siteUrl}favicon.svg`,
  areaServed: "India",
  // Uncomment and fill in your real details:
  // telephone: "+91XXXXXXXXXX",
  // sameAs: ["https://instagram.com/yourpage"],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={`${fraunces.variable} ${inter.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Providers>
          <PublicShell>{children}</PublicShell>
        </Providers>
      </body>
    </html>
  );
}
