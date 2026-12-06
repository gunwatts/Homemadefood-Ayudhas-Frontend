// Central SEO settings. Edit the CONFIG block below, everything else reads from it.
import { SNAPSHOT } from "./snapshot";
import { BASE_PATH, SITE_URL } from "./config";
import type { Product } from "./types";

export const SEO = {
  brand: "Dhanvitha Homefoods",
  // TODO: put your real village / mandal name here (shown to Google as the business location)
  village: "vendor",
  nearTown: "Bhimavaram",
  district: "West Godavari",
  region: "Andhra Pradesh",
  country: "IN",
  // Optional: fill in if you want them in structured data
  phone: "+918919631188", // e.g. "+919XXXXXXXXX"
  email: "basereddyvenkatesh262@gmail.com",
  latitude: undefined as number | undefined,
  longitude: undefined as number | undefined,
  sameAs: [] as string[], // e.g. ["https://www.instagram.com/yourpage", "https://www.facebook.com/yourpage"]
};

export const SITE_ROOT = `${SITE_URL}${BASE_PATH}`;
export const absUrl = (path: string) => `${SITE_ROOT}${path.startsWith("/") ? path : `/${path}`}`;

/** Other names people search for each product (English + Telugu). Key = product slug. */
export const PRODUCT_ALIASES: Record<string, string[]> = {
  "avakaya-mango-pickle": ["Avakai pickle", "Avakaya pachadi", "Andhra mango pickle", "ఆవకాయ పచ్చడి", "ఆవకాయ"],
  "gongura-pickle": ["Gongura pachadi", "Sorrel leaves pickle", "Roselle leaf pickle", "గోంగూర పచ్చడి", "గోంగూర"],
  "tomato-pickle": ["Tomato pachadi", "Tomato thokku", "టమాటా పచ్చడి"],
  sunnundalu: ["Minapa sunnundalu", "Urad dal laddu", "Black gram laddu", "సున్నుండలు"],
  ariselu: ["Ariselu sweet", "Andhra ariselu", "Adhirasam", "అరిసెలు"],
  "kobbari-laddu": ["Coconut laddu", "Kobbari laddoo", "Coconut ladoo", "కొబ్బరి లడ్డు"],
  "kandi-podi": ["Kandi pappu podi", "Toor dal podi", "Andhra gunpowder", "కంది పొడి"],
  chekkalu: ["Chekkalu", "Pappu chekkalu", "Rice crackers", "Andhra chekkalu", "చెక్కలు"],
};

export const aliasesFor = (slug: string) => PRODUCT_ALIASES[slug] ?? [];

export const placeText = () =>
  [SEO.village, `near ${SEO.nearTown}`, SEO.district + " district", SEO.region].filter(Boolean).join(", ");

export function businessJsonLd() {
  const name = SNAPSHOT.content.business_name?.body?.trim() || SEO.brand;
  return {
    "@context": "https://schema.org",
    "@type": ["Store", "FoodEstablishment"],
    "@id": `${SITE_ROOT}/#business`,
    name: SEO.brand,
    alternateName: name !== SEO.brand ? [name] : undefined,
    description: `Home-made village pickles, Telugu sweets and traditional Andhra snacks from ${placeText()}.`,
    url: `${SITE_ROOT}/`,
    image: `${SITE_ROOT}/favicon.svg`,
    servesCuisine: "Andhra",
    telephone: SEO.phone || undefined,
    email: SEO.email || undefined,
    address: {
      "@type": "PostalAddress",
      addressLocality: SEO.village || SEO.nearTown,
      addressSubregion: SEO.district,
      addressRegion: SEO.region,
      addressCountry: SEO.country,
    },
    geo: SEO.latitude && SEO.longitude ? { "@type": "GeoCoordinates", latitude: SEO.latitude, longitude: SEO.longitude } : undefined,
    areaServed: [
      { "@type": "City", name: SEO.nearTown },
      { "@type": "AdministrativeArea", name: SEO.district },
      { "@type": "State", name: SEO.region },
      { "@type": "Country", name: "India" },
    ],
    sameAs: SEO.sameAs.length ? SEO.sameAs : undefined,
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SEO.brand,
    url: `${SITE_ROOT}/`,
    inLanguage: ["en-IN", "te"],
  };
}

export function productJsonLd(p: Product) {
  const url = absUrl(`/products/${p.slug}/`);
  const extra = [
    p.ingredients_text && `Ingredients: ${p.ingredients_text}`,
    p.allergen_text && `Allergens: ${p.allergen_text}`,
    p.shelf_life_text && `Shelf life: ${p.shelf_life_text}`,
    p.storage_text && `Storage: ${p.storage_text}`,
  ].filter(Boolean);
  const description = [p.short_description, p.description, ...extra].filter(Boolean).join(" ").trim();
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${url}#product`,
    name: p.name,
    alternateName: aliasesFor(p.slug),
    description: description || p.name,
    image: p.images.map((i) => i.url),
    category: p.category_name ?? undefined,
    sku: p.slug,
    brand: { "@type": "Brand", name: SEO.brand },
    manufacturer: { "@type": "Organization", name: SEO.brand },
    countryOfOrigin: { "@type": "Country", name: "India" },
    url,
    offers: p.variants.map((v) => ({
      "@type": "Offer",
      name: `${p.name} – ${v.label}`,
      sku: `${p.slug}-${v.label.replace(/\s+/g, "").toLowerCase()}`,
      url,
      price: (v.price_paise / 100).toFixed(2),
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@type": "Organization", name: SEO.brand },
    })),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absUrl(it.path),
    })),
  };
}

export function itemListJsonLd(products: Product[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${SEO.brand} products`,
    itemListElement: products.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: absUrl(`/products/${p.slug}/`),
      name: p.name,
    })),
  };
}

/** Safe JSON for <script type="application/ld+json">. */
export const ld = (obj: unknown) => JSON.stringify(obj).replace(/</g, "\\u003c");
