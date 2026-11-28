import type { Metadata } from "next";
import { Crumbs } from "@/components/Layout";
import { PageHero } from "@/components/Bits";
import BoxBuilder from "@/components/BoxBuilder";
import JsonLd, { crumbsLd } from "@/components/JsonLd";
import { OG, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Build a Mochi Gift Box — Choose Every Flavour",
  description: "Build your own box of 6 or 12 hand-made mochi. Pick from strawberry, matcha, black sesame, kinako, yuzu, ube and more, and we'll pack it with a ribbon and note card.",
  alternates: { canonical: "/build-a-box/" },
  openGraph: { title: "Build a box | Mochi Mochi", url: "/build-a-box/", images: [OG] },
};

export default function BuildABoxPage() {
  return (
    <>
      <PageHero kicker="ギフト · Build a box" title="Make it yours" lede="Choose six or twelve, arrange them just so, then close the lid. We'll pack it exactly the way you built it." />
      <section className="section tight">
        <Crumbs items={[{ href: "/", label: "Home" }, { label: "Build a box" }]} />
        <BoxBuilder />
      </section>
      <JsonLd data={crumbsLd([{ name: "Home", url: `${SITE_URL}/` }, { name: "Build a box", url: `${SITE_URL}/build-a-box/` }])} />
    </>
  );
}
