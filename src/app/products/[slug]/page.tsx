import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { ProductDetail } from "@/components/ProductDetail";
import { SNAPSHOT } from "@/lib/snapshot";
import { absUrl, aliasesFor, breadcrumbJsonLd, productJsonLd, SEO } from "@/lib/seo";
import { priceRange } from "@/lib/format";

// Static export: one HTML page per product in the build snapshot. Products added later
// are served by /product/?slug=… until the next site build.
export const dynamicParams = false;

export function generateStaticParams() {
  const slugs = SNAPSHOT.products.map((p) => ({ slug: p.slug }));
  return slugs.length ? slugs : [{ slug: "unavailable" }];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = SNAPSHOT.products.find((x) => x.slug === slug);
  if (!p) return { title: "Product", robots: { index: false } };

  const url = absUrl(`/products/${p.slug}/`);
  const kind = p.category_name ? p.category_name.toLowerCase() : "food";
  const names = [p.name, ...aliasesFor(p.slug).filter((a) => /^[\x20-\x7E]+$/.test(a)).slice(0, 2)].join(", ");
  const price = priceRange(p.variants.map((v) => v.price_paise));
  const summary = (p.short_description || p.description || "").replace(/\s+/g, " ").trim();
  const description = (
    `${names} – home-made Andhra ${kind} from ${SEO.nearTown}, ${SEO.district}. ` +
    (summary ? `${summary} ` : "") +
    (price ? `${price} per pack. ` : "") +
    `Order on WhatsApp.`
  ).slice(0, 300);
  const title = `${p.name} – Home-made Andhra ${p.category_name ?? "Food"}, ${SEO.nearTown}`;
  const image = p.images[0]?.url;

  return {
    title,
    description,
    keywords: [p.name, ...aliasesFor(p.slug), `${p.name} ${SEO.nearTown}`, `home made ${p.name}`, SEO.brand],
    alternates: { canonical: url },
    openGraph: { title: `${p.name} | ${SEO.brand}`, description, url, type: "website", images: image ? [image] : undefined },
    twitter: { card: image ? "summary_large_image" : "summary", title: `${p.name} | ${SEO.brand}`, description },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = SNAPSHOT.products.find((x) => x.slug === slug);
  return (
    <>
      {p && (
        <>
          <JsonLd data={productJsonLd(p)} />
          <JsonLd
            data={breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Products", path: "/products/" },
              { name: p.name, path: `/products/${p.slug}/` },
            ])}
          />
        </>
      )}
      <ProductDetail slug={slug} />
    </>
  );
}
