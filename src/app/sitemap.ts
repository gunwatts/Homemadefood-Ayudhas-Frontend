import type { MetadataRoute } from "next";
import { SNAPSHOT } from "@/lib/snapshot";
import { BASE_PATH, SITE_URL } from "@/lib/config";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = `${SITE_URL}${BASE_PATH}`;

  const pages: MetadataRoute.Sitemap = [
    { path: "", priority: 1, changeFrequency: "weekly" as const },
    { path: "products/", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "story/", priority: 0.6, changeFrequency: "monthly" as const },
    { path: "videos/", priority: 0.5, changeFrequency: "monthly" as const },
    { path: "gallery/", priority: 0.5, changeFrequency: "monthly" as const },
    { path: "contact/", priority: 0.6, changeFrequency: "yearly" as const },
    { path: "privacy/", priority: 0.2, changeFrequency: "yearly" as const },
    { path: "terms/", priority: 0.2, changeFrequency: "yearly" as const },
  ].map(({ path, priority, changeFrequency }) => ({
    url: `${base}/${path}`,
    lastModified: SNAPSHOT.generated_at,
    priority,
    changeFrequency,
  }));

  const products: MetadataRoute.Sitemap = SNAPSHOT.products.map((p) => ({
    url: `${base}/products/${p.slug}/`,
    lastModified: p.updated_at,
    priority: 0.8,
    changeFrequency: "weekly" as const,
    images: p.images.map((i) => i.url),
  }));

  return [...pages, ...products];
}
