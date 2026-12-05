import Hero from "@/components/Hero";
import ProductGrid from "@/components/ProductGrid";
import HomeCTA from "@/components/HomeCTA";
import { getProducts } from "@/lib/catalog";
import { SITE_NAME, SITE_DESCRIPTION } from "@/lib/site-config";
import { getPriceRange } from "@/lib/pricing";
import { RevealGroup, RevealItem } from "@/components/Reveal";

export const revalidate = 60;

export const metadata = {
  title: `${SITE_NAME} — Wall Frames & Canvas Art, Pakistan`,
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
};

export default async function Home() {
  const products = await getProducts();
  const bestsellers = products.slice(0, 8);
  const startingPrice = products.length
    ? Math.min(...products.map((product) => getPriceRange(product).min))
    : null;

  return (
    <main>
      <Hero />

      <RevealGroup className="grid grid-cols-2 gap-x-4 gap-y-6 border-y border-cream/5 px-4 py-7 sm:flex sm:justify-center sm:gap-12 sm:py-8">
        {[
          { v: "4 sizes", l: "A4 - A2" },
          { v: startingPrice == null ? "Explore the collection" : `From Rs. ${Math.round(startingPrice).toLocaleString("en-PK")}`, l: "Starting price" },
          { v: "5-7 days", l: "Delivery in PK" },
          { v: "COD", l: "Available" },
        ].map((s) => (
          <RevealItem key={s.l} className="text-center">
            <div className="text-base font-semibold sm:text-lg">{s.v}</div>
            <div className="mt-1 text-xs text-cream/40">{s.l}</div>
          </RevealItem>
        ))}
      </RevealGroup>

      <ProductGrid
        eyebrow="Featured pieces"
        title="The ones worth building a room around."
        products={bestsellers}
        id="featured"
      />

      <section className="border-y border-cream/5 py-12">
        <RevealGroup className="mx-auto flex max-w-4xl flex-wrap justify-center gap-3 px-5">
          {["Cash on Delivery","JazzCash - Easypaisa","WhatsApp ordering","Ships from Lahore","Secure packaging"].map((t) => (
            <RevealItem key={t}>
              <span className="inline-block rounded-full border border-cream/10 px-4 py-2 text-xs text-cream/60 transition-colors duration-300 hover:border-gold/40 hover:text-cream">{t}</span>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      <HomeCTA />
    </main>
  );
}
