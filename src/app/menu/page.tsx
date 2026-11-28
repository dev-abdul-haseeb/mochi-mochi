import type { Metadata } from "next";
import { Crumbs } from "@/components/Layout";
import { PageHero } from "@/components/Bits";
import { MenuBrowser } from "@/components/Shop";
import { MochiBlob } from "@/components/Art";
import JsonLd, { crumbsLd } from "@/components/JsonLd";
import { OG, SITE_URL } from "@/lib/site";
import { PRODUCTS } from "@/lib/products";

export const metadata: Metadata = {
  title: "Menu — Mochi, Daifuku, Dango, Wagashi & Matcha",
  description: "Our full menu of hand-made Japanese sweets: strawberry daifuku, matcha mochi, mitarashi and hanami dango, taiyaki, dorayaki, nerikiri, matcha lattes and gift boxes.",
  alternates: { canonical: "/menu/" },
  openGraph: { title: "Menu | Mochi Mochi", url: "/menu/", images: [OG] },
};

export default function MenuPage() {
  return (
    <>
      <PageHero
        kicker="おしながき · The menu"
        title="Today's sweets"
        lede="Nineteen sweets, all made this morning. Vegan and gluten-free options marked on every one."
        art={<div className="ph-blobs">{(["strawberry", "matcha", "yuzu"] as const).map((f, i) => <MochiBlob key={f} flavour={f} face={i === 1 ? "sleepy" : "happy"} className={`b${i}`} />)}</div>}
      />
      <section className="section tight">
        <Crumbs items={[{ href: "/", label: "Home" }, { label: "Menu" }]} />
        <MenuBrowser />
      </section>
      <JsonLd
        data={[
          crumbsLd([{ name: "Home", url: `${SITE_URL}/` }, { name: "Menu", url: `${SITE_URL}/menu/` }]),
          { "@context": "https://schema.org", "@type": "ItemList", name: "Menu", itemListElement: PRODUCTS.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE_URL}/menu/${p.slug}/`, name: p.name })) },
        ]}
      />
    </>
  );
}
