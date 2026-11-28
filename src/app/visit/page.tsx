import type { Metadata } from "next";
import { Crumbs } from "@/components/Layout";
import { PageHero, Photo } from "@/components/Bits";
import Visit from "@/components/Visit";
import JsonLd, { crumbsLd } from "@/components/JsonLd";
import { SHOPS } from "@/lib/content";
import { OG, PHOTOS, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Visit Our Mochi Shops — Hours & Locations",
  description: "Visit Mochi Mochi on Maple Street for fresh daifuku, taiyaki and the Saturday mochi-pounding demo, or the Garden Teahouse for nerikiri and matcha.",
  alternates: { canonical: "/visit/" },
  openGraph: { title: "Visit | Mochi Mochi", url: "/visit/", images: [OG] },
};

export default function VisitPage() {
  return (
    <>
      <PageHero kicker="おみせ · Visit" title="Come say konnichiwa" lede="Two little shops, one pounding table. Sit down for matcha, or grab a box on the way home." art={<Photo id={PHOTOS.dangoLatte} alt="Warabi mochi, dango and an iced matcha latte on a café table" ratio="4 / 3" priority />} />
      <section className="section tight">
        <Crumbs items={[{ href: "/", label: "Home" }, { label: "Visit" }]} />
        <Visit />
      </section>
      <JsonLd
        data={[
          ...SHOPS.map((s) => ({ "@context": "https://schema.org", "@type": "Bakery", name: `${SITE_NAME} — ${s.name}`, description: s.blurb, url: `${SITE_URL}/visit/#${s.slug}` })),
          crumbsLd([{ name: "Home", url: `${SITE_URL}/` }, { name: "Visit", url: `${SITE_URL}/visit/` }]),
        ]}
      />
    </>
  );
}
