import type { Metadata } from "next";
import { ProductDetail } from "@/components/ProductDetail";
import { SNAPSHOT } from "@/lib/snapshot";
import { BASE_PATH, SITE_URL } from "@/lib/config";

// Static export: one HTML page per product in the build snapshot. Products added later
// are served by /product/?slug=… until the next site build.
export const dynamicParams = false;

const BRAND = "Dhanvitha Homefoods";

export function generateStaticParams() {
  const slugs = SNAPSHOT.products.map((p) => ({ slug: p.slug }));
  return slugs.length ? slugs : [{ slug: "unavailable" }];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = SNAPSHOT.products.find((x) => x.slug === slug);
  if (!p) return { title: "Product" };

  const url = `${SITE_URL}${BASE_PATH}/products/${p.slug}/`;
  const base = (p.short_description || p.description || "").slice(0, 120).trim();
  const description =
    `${p.name} by ${BRAND} – homemade Andhra & Telugu food from Godavari. ` +
    (base ? `${base} ` : "") +
    `Order on WhatsApp.`;

  return {
    // The layout template appends " | Dhanvitha Homefoods"
    title: `${p.name} – Homemade Andhra Telugu Food`,
    description: description.slice(0, 300),
    alternates: { canonical: url },
    openGraph: {
      title: `${p.name} | ${BRAND}`,
      description: p.short_description || description,
      url,
      type: "website",
      images: p.images[0] ? [p.images[0].url] : undefined,
    },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = SNAPSHOT.products.find((x) => x.slug === slug);

  const jsonLd = p && {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: p.short_description || p.description,
    image: p.images.map((i) => i.url),
    category: p.category_name ?? undefined,
    brand: { "@type": "Brand", name: BRAND },
    url: `${SITE_URL}${BASE_PATH}/products/${p.slug}/`,
  };

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      )}
      <ProductDetail slug={slug} />
    </>
  );
}
