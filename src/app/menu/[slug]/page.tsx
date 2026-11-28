import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductView from "@/components/ProductView";
import JsonLd, { crumbsLd } from "@/components/JsonLd";
import { PRODUCTS, catLabel, getProduct } from "@/lib/products";
import { SITE_NAME, SITE_URL, img } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  const description = `${p.blurb} ${p.tags.join(", ")}. From $${p.sizes[0].price}, made fresh every morning.`;
  return {
    title: `${p.name} (${p.jp}) — ${catLabel(p.cat)}`,
    description,
    alternates: { canonical: `/menu/${p.slug}/` },
    openGraph: { title: `${p.name} | ${SITE_NAME}`, description, url: `/menu/${p.slug}/`, images: [{ url: img(p.photo), width: 1400, height: 933, alt: p.name }] },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();
  const url = `${SITE_URL}/menu/${p.slug}/`;
  return (
    <>
      <ProductView p={p} />
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Product",
            name: p.name,
            alternateName: p.jp,
            sku: `MO-${String(p.no).padStart(3, "0")}`,
            description: p.description,
            brand: { "@type": "Brand", name: SITE_NAME },
            category: catLabel(p.cat),
            image: `${SITE_URL}${img(p.photo)}`,
            url,
            offers: p.sizes.map((s) => ({ "@type": "Offer", name: s.label, price: s.price.toFixed(2), priceCurrency: "USD", availability: "https://schema.org/InStock", url })),
          },
          crumbsLd([{ name: "Home", url: `${SITE_URL}/` }, { name: "Menu", url: `${SITE_URL}/menu/` }, { name: p.name, url }]),
        ]}
      />
    </>
  );
}
