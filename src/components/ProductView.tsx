"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useAnimate, useMotionValue, useSpring, useTransform } from "motion/react";
import { useCart } from "@/lib/cart";
import { money } from "@/lib/fx";
import { catLabel, related, tint, type Product } from "@/lib/products";
import { FREE_SHIPPING } from "@/lib/site";
import { ProductImage, Sticker } from "./Art";
import { Accordion, QtyStepper, SaveButton, Segmented } from "./Controls";
import { Crumbs, SectionHead } from "./Layout";
import { ProductGrid } from "./Shop";

export default function ProductView({ p }: { p: Product }) {
  const { addProduct, saved, toggleSave } = useCart();
  const [size, setSize] = useState(p.sizes[0].label);
  const [choice, setChoice] = useState(p.option?.values[0]);
  const [qty, setQty] = useState(1);
  const price = p.sizes.find((s) => s.label === size)?.price ?? p.sizes[0].price;
  const artRef = useRef<HTMLDivElement>(null);
  const [btnScope, run] = useAnimate();

  // 05 follow through: the photo drifts after the pointer on soft springs
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const tx = useSpring(useTransform(px, [-0.5, 0.5], [-10, 10]), { stiffness: 120, damping: 16 });
  const ty = useSpring(useTransform(py, [-0.5, 0.5], [-8, 8]), { stiffness: 120, damping: 16 });

  const add = () => {
    run(btnScope.current, { scaleY: [1, 0.8, 1.06, 1], scaleX: [1, 1.07, 0.98, 1] }, { duration: 0.45, times: [0, 0.3, 0.65, 1] });
    addProduct(p, size, choice, qty, artRef.current);
  };

  return (
    <>
      <section className="pdp">
        <div
          className="pdp-stage"
          style={{ ["--t" as string]: tint(p) }}
          onPointerMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            px.set((e.clientX - r.left) / r.width - 0.5);
            py.set((e.clientY - r.top) / r.height - 0.5);
          }}
          onPointerLeave={() => { px.set(0); py.set(0); }}
        >
          <motion.div ref={artRef} className="pdp-photo" style={{ x: tx, y: ty }} initial={{ scale: 0.9, opacity: 0, rotate: -3 }} animate={{ scale: 1, opacity: 1, rotate: -1.5 }} transition={{ type: "spring", stiffness: 220, damping: 16 }}>
            <ProductImage p={p} eager />
          </motion.div>
          <motion.div className="pdp-sticker" initial={{ scale: 0, rotate: -60 }} animate={{ scale: 1, rotate: 12 }} transition={{ delay: 0.5, type: "spring", stiffness: 300, damping: 11 }}>
            <Sticker tone="#f6d56b"><b className="jp">{p.jp}</b></Sticker>
          </motion.div>
        </div>

        <div className="pdp-info">
          <Crumbs items={[{ href: "/", label: "Home" }, { href: "/menu/", label: "Menu" }, { href: `/menu/?cat=${p.cat}`, label: catLabel(p.cat) }, { label: p.name }]} />
          <p className="eyebrow"><span className="dot" />{catLabel(p.cat)}{p.tag ? ` · ${p.tag}` : ""}</p>
          <h1 className="pdp-h">{p.name}</h1>
          <p className="pdp-lede">{p.blurb}</p>
          <div className="card-tags big">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
          <div className="pdp-price">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.b key={price} initial={{ y: -14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 14, opacity: 0 }}>{money(price)}</motion.b>
            </AnimatePresence>
            <span>Free delivery over {money(FREE_SHIPPING)}</span>
          </div>

          <div className="pdp-buy">
            {p.sizes.length > 1 && <Segmented label="Size" options={p.sizes.map((s) => s.label)} value={size} onChange={setSize} sub={(o) => money(p.sizes.find((s) => s.label === o)!.price)} />}
            {p.option && <Segmented label={p.option.label} options={p.option.values} value={choice ?? p.option.values[0]} onChange={setChoice} />}
            <div className="pdp-row">
              <QtyStepper value={qty} onChange={setQty} />
              <motion.button ref={btnScope} className="btn big" onClick={add}>Add to bag — {money(price * qty)}</motion.button>
              <SaveButton on={saved.includes(p.slug)} onToggle={() => toggleSave(p.slug)} label={p.name} />
            </div>
            <p className="fresh-note">✿ Made fresh this morning · {p.keeps}</p>
          </div>

          <Accordion
            defaultOpen={0}
            items={[
              { q: "About this sweet", a: <p>{p.description}</p> },
              { q: "Allergens & dietary", a: <p><b>Allergens:</b> {p.allergens} {p.tags.join(" · ")}. Mochi is very chewy — please cut it small for children.</p> },
              { q: "Keeping & delivery", a: <p>{p.keeps} Order before 11 a.m. for same-day local delivery, or pick up from either shop. <Link href="/faq/#freshness">Storage tips</Link>.</p> },
            ]}
          />
        </div>
      </section>

      <section className="section">
        <SectionHead kicker="Goes well with" title={<>Make it <em>a little feast</em></>} action={<Link className="link-arrow" href="/build-a-box/">Build a box</Link>} />
        <ProductGrid items={related(p, 4)} />
      </section>
    </>
  );
}
