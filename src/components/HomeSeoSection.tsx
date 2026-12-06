import Link from "next/link";
import { SNAPSHOT } from "@/lib/snapshot";
import { aliasesFor, SEO } from "@/lib/seo";

/** Server-rendered text block for the home page: gives Google the place, the product names
 *  (English + Telugu) and links to every product page. */
export function HomeSeoSection() {
  const where = [SEO.village, SEO.nearTown, SEO.district + " district", SEO.region].filter(Boolean);
  return (
    <section aria-labelledby="about-seo" className="container-page py-14">
      <h2 id="about-seo" className="text-2xl font-semibold sm:text-3xl">
        Home-made village pickles &amp; Telugu sweets from near {SEO.nearTown}, {SEO.district}
      </h2>
      <p className="mt-4 max-w-3xl text-muted">
        {SEO.brand} makes traditional Andhra pickles, sweets and podis at home in a village near {SEO.nearTown} in{" "}
        {where.slice(1).join(", ")}. From avakaya mango pickle and gongura pachadi to ariselu, sunnundalu and kobbari
        laddu, every item is prepared in small batches in a home kitchen. See the photos, pack sizes and prices below,
        then send an enquiry on WhatsApp and we confirm availability and delivery with you.
      </p>
      <p lang="te" className="mt-4 max-w-3xl text-muted">
        {SEO.nearTown} సమీపంలోని మా గ్రామంలో ఇంట్లోనే తయారుచేసిన ఆవకాయ, గోంగూర, టమాటా పచ్చళ్ళు మరియు అరిసెలు,
        సున్నుండలు, కొబ్బరి లడ్డు, కంది పొడి, చెక్కలు వంటి సంప్రదాయ తెలుగు వంటకాలు.
      </p>
      <ul className="mt-6 grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
        {SNAPSHOT.products.map((p) => (
          <li key={p.id}>
            <Link href={`/products/${p.slug}/`} className="font-semibold text-brand hover:underline">
              {p.name}
            </Link>
            {aliasesFor(p.slug).length > 0 && (
              <span className="text-sm text-muted"> – {aliasesFor(p.slug).slice(0, 3).join(", ")}</span>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
