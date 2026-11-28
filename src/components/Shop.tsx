"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useCart } from "@/lib/cart";
import { money } from "@/lib/fx";
import { CATS, PRODUCTS, fromPrice, tint, type Cat, type Product } from "@/lib/products";
import { ProductImage } from "./Art";

/** Tiny round badges instead of text pills: a leaf for vegan, a rice grain for gluten-free. */
function DietDots({ p }: { p: Product }) {
  return (
    <span className="diet-dots">
      {p.tags.includes("Vegan") && <i className="dd vegan" title="Vegan" aria-label="Vegan">🌱</i>}
      {p.tags.includes("Gluten-free") && <i className="dd gf" title="Gluten-free" aria-label="Gluten-free">GF</i>}
    </span>
  );
}

/**
 * A "dish" on a pastel pillow: a round photo on a plate, the Japanese name running vertically,
 * and a puffy + button. Featured sweets take a wide tile in the bento grid.
 */
export function Dish({ p, i = 0, wide = false }: { p: Product; i?: number; wide?: boolean }) {
  const { addProduct, saved, toggleSave } = useCart();
  const plateRef = useRef<HTMLDivElement>(null);
  const href = `/menu/${p.slug}/`;
  const on = saved.includes(p.slug);
  return (
    <motion.article
      className={`dish ${wide ? "wide" : ""}`}
      layout
      initial={{ opacity: 0, y: 40, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.2 } }}
      transition={{ type: "spring", stiffness: 220, damping: 20, delay: (i % 4) * 0.05 }}
      style={{ ["--t" as string]: tint(p) }}
    >
      <Link href={href} className="dish-link" aria-label={`${p.name}, from ${money(fromPrice(p))}`}>
        <div className="dish-plate" ref={plateRef}>
          <ProductImage p={p} className="dish-img" />
        </div>
        <span className="dish-jp jp" aria-hidden="true">{p.jp}</span>
      </Link>
      {p.tag && <span className="dish-tag">{p.tag}</span>}
      <motion.button className={`dish-save ${on ? "on" : ""}`} whileTap={{ scale: 0.7 }} onClick={() => toggleSave(p.slug)} aria-pressed={on} aria-label={on ? `Remove ${p.name} from saved` : `Save ${p.name}`}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.6-9.2C.8 8.2 3.1 4 7 4c2.2 0 3.7 1.3 5 3 1.3-1.7 2.8-3 5-3 3.9 0 6.2 4.2 4.6 7.8C19.5 16.4 12 21 12 21Z" /></svg>
      </motion.button>
      <div className="dish-body">
        <h3><Link href={href}>{p.name}</Link></h3>
        {wide && <p className="dish-blurb">{p.blurb}</p>}
        <div className="dish-foot">
          <span className="dish-price">{p.sizes.length > 1 && <small>from</small>}{money(fromPrice(p))}</span>
          <DietDots p={p} />
          {/* 02 anticipation + 01 squash: the puffy button presses flat before the petal flies */}
          <motion.button className="dish-add" whileTap={{ scaleY: 0.72, scaleX: 1.18 }} whileHover={{ scale: 1.08 }} onClick={() => addProduct(p, p.sizes[0].label, p.option?.values[0], 1, plateRef.current)} aria-label={`Add ${p.name} to bag`}>
            <span aria-hidden="true">+</span>
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}

/** Kept for other pages: a bento grid where the first sweet takes a wide tile. */
export function ProductGrid({ items, featureFirst = false }: { items: Product[]; featureFirst?: boolean }) {
  return (
    <div className="bento">
      {items.map((p, i) => <Dish key={p.slug} p={p} i={i} wide={featureFirst && i === 0} />)}
    </div>
  );
}

const DIETS = ["Any", "Vegan", "Gluten-free"] as const;
const SORTS = { featured: "Featured", low: "Price ↑", high: "Price ↓", az: "A–Z" } as const;
const DANGO = ["#f9cfd9", "#fff3d6", "#cfe3b8", "#f6e2a6", "#e2d6f5", "#ffd9c7", "#f4c2d0"];

export function MenuBrowser() {
  const [cat, setCat] = useState<Cat | "all">("all");
  const [diet, setDiet] = useState<(typeof DIETS)[number]>("Any");
  const [sort, setSort] = useState<keyof typeof SORTS>("featured");
  const railRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("cat");
    if (q && CATS.some((c) => c.id === q)) setCat(q as Cat);
  }, []);

  const pick = (c: Cat | "all", el?: HTMLElement) => {
    setCat(c);
    window.history.replaceState(null, "", c === "all" ? "/menu/" : `/menu/?cat=${c}`);
    const row = railRef.current;
    if (el && row && row.scrollWidth > row.clientWidth) row.scrollTo({ left: el.offsetLeft - (row.clientWidth - el.offsetWidth) / 2, behavior: "smooth" });
  };

  const items = useMemo(() => {
    let list = PRODUCTS.filter((p) => (cat === "all" || p.cat === cat) && (diet === "Any" || p.tags.includes(diet)));
    if (sort === "low") list = [...list].sort((a, b) => fromPrice(a) - fromPrice(b));
    if (sort === "high") list = [...list].sort((a, b) => fromPrice(b) - fromPrice(a));
    if (sort === "az") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [cat, diet, sort]);
  // every bestseller / featured sweet gets a wide tile when browsing everything
  const isWide = (p: Product, i: number) => sort === "featured" && diet === "Any" && (i === 0 || (cat === "all" && (p.tag === "Hand-sculpted" || p.tag === "Ready to gift")));

  return (
    <div className="menu">
      {/* The category list is a dango skewer: one ball per category, threaded on a stick */}
      <nav className="skewer" aria-label="Category">
        <div className="skewer-rail" ref={railRef} role="tablist">
          <span className="skewer-stick" aria-hidden="true" />
          {CATS.map((c, i) => {
            const on = cat === c.id;
            return (
              <button key={c.id} role="tab" aria-selected={on} className={`dango ${on ? "on" : ""}`} onClick={(e) => pick(c.id, e.currentTarget)} style={{ ["--d" as string]: DANGO[i % DANGO.length] }}>
                <motion.span className="dango-ball" animate={on ? { scale: [1, 1.25, 0.92, 1.06, 1] } : { scale: 1 }} transition={{ duration: 0.5 }}>
                  <span className="jp">{c.jp}</span>
                </motion.span>
                <span className="dango-label">{c.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      <div className="menu-main">
        <div className="menu-bar">
          <p className="count" aria-live="polite"><b>{items.length}</b> {items.length === 1 ? "sweet" : "sweets"} on the counter</p>
          <div className="menu-tools">
            <div className="toggle" role="group" aria-label="Dietary">
              {DIETS.map((d) => (
                <button key={d} className={diet === d ? "on" : ""} aria-pressed={diet === d} onClick={() => setDiet(d)}>
                  {diet === d && <motion.span layoutId="diet-pill" className="toggle-pill" transition={{ type: "spring", stiffness: 600, damping: 34 }} />}
                  <span>{d === "Any" ? "All" : d}</span>
                </button>
              ))}
            </div>
            <div className="toggle" role="group" aria-label="Sort">
              {(Object.keys(SORTS) as (keyof typeof SORTS)[]).map((k) => (
                <button key={k} className={sort === k ? "on" : ""} aria-pressed={sort === k} onClick={() => setSort(k)}>
                  {sort === k && <motion.span layoutId="sort-pill" className="toggle-pill" transition={{ type: "spring", stiffness: 600, damping: 34 }} />}
                  <span>{SORTS[k]}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
        <motion.div className="bento" layout>
          <AnimatePresence mode="popLayout">
            {items.map((p, i) => <Dish key={p.slug} p={p} i={i} wide={isWide(p, i)} />)}
          </AnimatePresence>
        </motion.div>
        {items.length === 0 && (
          <div className="empty">
            <p>Nothing like that on the counter today.</p>
            <button className="btn ghost" onClick={() => { setDiet("Any"); pick("all"); }}>Show everything</button>
          </div>
        )}
      </div>
    </div>
  );
}
