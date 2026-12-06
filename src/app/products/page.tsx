import type { Metadata } from "next";
import { Suspense } from "react";
import { JsonLd } from "@/components/JsonLd";
import { ProductsFallback } from "@/components/ProductsFallback";
import { ProductsView } from "@/components/ProductsView";
import { SNAPSHOT } from "@/lib/snapshot";
import { absUrl, breadcrumbJsonLd, itemListJsonLd, SEO } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Home-made Pickles, Sweets & Podis – Avakaya, Gongura, Ariselu",
  description:
    `Buy home-made Andhra pickles (avakaya, gongura, tomato), Telugu sweets (ariselu, sunnundalu, kobbari laddu) and podis ` +
    `from ${SEO.nearTown}, ${SEO.district}. Packs, prices and photos. Order on WhatsApp.`,
  alternates: { canonical: absUrl("/products/") },
};

export default function ProductsPage() {
  return (
    <>
      <JsonLd data={itemListJsonLd(SNAPSHOT.products)} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Products", path: "/products/" }])} />
      <Suspense fallback={<ProductsFallback />}>
        <ProductsView />
      </Suspense>
    </>
  );
}
