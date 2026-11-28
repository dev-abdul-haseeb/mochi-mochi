import type { Metadata } from "next";
import Link from "next/link";
import { BoxTeaser, CategoryTiles, Hero, Letter, Reviews, ShopsTeaser, Squish, Steps } from "@/components/Home";
import { Marquee, SectionHead } from "@/components/Layout";
import { ProductGrid } from "@/components/Shop";
import JsonLd from "@/components/JsonLd";
import { getProduct } from "@/lib/products";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const TODAY = ["strawberry-daifuku", "matcha-daifuku", "hanami-dango", "nerikiri-set"].map((s) => getProduct(s)!);

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee items={["Pounded fresh at 6 a.m.", "Gluten-free rice mochi", "Free delivery over $45", "Gift boxes with ribbon", "Eat slowly ♡"]} />

      <section className="section">
        <SectionHead kicker="Today's tray" title={<>Fresh out of <em>the usu</em></>} hint="Our four most-loved sweets. Gone by mid-afternoon most days." action={<Link className="link-arrow" href="/menu/">Full menu</Link>} />
        <ProductGrid items={TODAY} />
      </section>

      <section className="section squish-sec">
        <Squish />
      </section>

      <BoxTeaser />

      <section className="section">
        <SectionHead kicker="How it's made" title={<>Pounded, wrapped, <em>eaten today</em></>} />
        <Steps />
      </section>

      <section className="section tight-top">
        <SectionHead kicker="The menu" title={<>Something for <em>every sweet tooth</em></>} />
        <CategoryTiles />
      </section>

      <section className="section">
        <SectionHead kicker="Come by" title={<>Two little <em>shops</em></>} action={<Link className="link-arrow" href="/visit/">Hours &amp; directions</Link>} />
        <ShopsTeaser />
      </section>

      <section className="section">
        <SectionHead kicker="Kind words" title={<>Happy, <em>sticky</em> fingers</>} />
        <Reviews />
      </section>

      <Letter />

      <JsonLd data={{ "@context": "https://schema.org", "@type": "ItemList", name: "Today's tray", itemListElement: TODAY.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE_URL}/menu/${p.slug}/`, name: p.name })) }} />
    </>
  );
}
