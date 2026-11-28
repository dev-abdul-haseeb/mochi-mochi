import type { Metadata } from "next";
import Link from "next/link";
import { Crumbs, Reveal, SectionHead } from "@/components/Layout";
import { CountUp, PageHero, Photo } from "@/components/Bits";
import { MochiBlob } from "@/components/Art";
import JsonLd, { crumbsLd } from "@/components/JsonLd";
import { TIMELINE, VALUES } from "@/lib/content";
import { OG, PHOTOS, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Story — Hand-Pounded Mochi Since 2019",
  description: "Mochi Mochi began with one wooden mallet and a Sunday market stall. Today we pound about 1,200 mochi by hand every morning across two little shops.",
  alternates: { canonical: "/story/" },
  openGraph: { title: "Our story | Mochi Mochi", url: "/story/", images: [OG] },
};

export default function StoryPage() {
  return (
    <>
      <PageHero kicker="ものがたり · Our story" title="One mallet, a lot of rice" lede="It started with a wooden usu, a borrowed kitchen and a grandmother's recipe for strawberry daifuku." art={<Photo id={PHOTOS.pounding} alt="A smiling baker swinging a wooden mallet to pound mochi" ratio="4 / 5" priority />} />
      <section className="section tight">
        <Crumbs items={[{ href: "/", label: "Home" }, { label: "Our story" }]} />
        <div className="stats">
          <div><b><CountUp to={1200} /></b><span>mochi pounded every morning</span></div>
          <div><b><CountUp to={400} /></b><span>mallet swings per batch</span></div>
          <div><b><CountUp to={8} /></b><span>flavours in the box builder</span></div>
          <div><b><CountUp to={2} /></b><span>little shops</span></div>
        </div>
      </section>

      <section className="section split">
        <div className="split-copy">
          <p className="eyebrow"><span className="dot" />How it began</p>
          <h2 className="h2">Grandma&apos;s daifuku, <em>every Sunday.</em></h2>
          <p>Haru grew up eating her grandmother&apos;s strawberry daifuku in Kyoto. When she moved away she couldn&apos;t find anything like it, so she bought a wooden mallet and started pounding mochi in a shared kitchen.</p>
          <p>The first market stall sold out by 10 a.m. It still does — we just have two shops now, and a few more mallets.</p>
        </div>
        <Photo id={PHOTOS.handBox} alt="Hands holding a small box of assorted wagashi" ratio="4 / 5" />
      </section>

      <section className="section">
        <SectionHead kicker="What we care about" title={<>Three <em>little</em> rules</>} />
        <div className="values">
          {VALUES.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.08} className="value">
              <span className="value-jp jp">{v.jp}</span>
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section pinkband">
        <SectionHead kicker="Timeline" title={<>From a stall <em>to two shops</em></>} />
        <ol className="timeline">
          {TIMELINE.map((t, i) => (
            <Reveal key={t.year} delay={i * 0.05}>
              <li><b>{t.year}</b><p>{t.text}</p></li>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="section about-end">
        <MochiBlob flavour="matcha" className="end-blob" />
        <h2 className="h2">Come and <em>squish one.</em></h2>
        <div className="row-btns">
          <Link className="btn" href="/menu/">See the menu</Link>
          <Link className="btn ghost" href="/visit/">Visit a shop</Link>
        </div>
      </section>
      <JsonLd data={crumbsLd([{ name: "Home", url: `${SITE_URL}/` }, { name: "Our story", url: `${SITE_URL}/story/` }])} />
    </>
  );
}
