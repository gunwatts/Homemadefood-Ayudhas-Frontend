import Link from "next/link";
import { priceRange } from "@/lib/format";
import { SNAPSHOT } from "@/lib/snapshot";

/** Server-rendered product list. It is in the static HTML, so Google sees every product
 *  even before JavaScript runs; the interactive ProductsView replaces it after hydration. */
export function ProductsFallback() {
  return (
    <section className="container-page py-10">
      <p className="eyebrow">Catalogue</p>
      <h1 className="mt-2 text-4xl font-semibold">Home-made pickles, sweets &amp; podis</h1>
      <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {SNAPSHOT.products.map((p) => (
          <li key={p.id} className="card p-4">
            {p.images[0] && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={p.images[0].url} alt={p.images[0].alt || p.name} width={800} height={600} loading="lazy" className="mb-3 aspect-[4/3] w-full rounded-xl object-cover" />
            )}
            <h2 className="text-lg font-semibold">
              <Link href={`/products/${p.slug}/`}>{p.name}</Link>
            </h2>
            {p.short_description && <p className="mt-1 text-sm text-muted">{p.short_description}</p>}
            <p className="mt-2 font-bold">{priceRange(p.variants.map((v) => v.price_paise))}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
