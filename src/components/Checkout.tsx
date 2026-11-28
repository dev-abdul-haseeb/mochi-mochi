"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useAnimate } from "motion/react";
import { useCart } from "@/lib/cart";
import { burst, money } from "@/lib/fx";
import { FREE_SHIPPING } from "@/lib/site";
import { MochiBlob } from "./Art";
import { QtyStepper } from "./Controls";
import { LineThumb, ShipBar, lineName } from "./CartDrawer";

const shipCost = (subtotal: number, method: string) => (method === "pickup" ? 0 : method === "express" ? 12 : subtotal >= FREE_SHIPPING ? 0 : 7);

export function CartPageView() {
  const { lines, subtotal, setQty, remove } = useCart();
  if (!lines.length)
    return (
      <div className="empty big-empty">
        <p>Your bag is empty.</p>
        <div className="row-btns">
          <Link className="btn" href="/menu/">See the menu</Link>
          <Link className="btn ghost" href="/build-a-box/">Build a box</Link>
        </div>
      </div>
    );
  return (
    <div className="cart-page">
      <ul className="lines big">
        <AnimatePresence initial={false}>
          {lines.map((l) => (
            <motion.li key={l.id} layout exit={{ opacity: 0, x: -80 }} transition={{ duration: 0.3 }}>
              <LineThumb l={l} />
              <div className="line-i">
                <b>{l.slug === "build-a-box" ? lineName(l) : <Link href={`/menu/${l.slug}/`}>{lineName(l)}</Link>}</b>
                <span className="mono">{l.opt}</span>
                <span className="mono unit">{money(l.price)} each</span>
              </div>
              <QtyStepper small value={l.qty} min={0} onChange={(n) => setQty(l.id, n)} />
              <span className="price">{money(l.price * l.qty)}</span>
              <button className="rm" onClick={() => remove(l.id)} aria-label={`Remove ${lineName(l)}`}>×</button>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      <aside className="summary">
        <ShipBar subtotal={subtotal} />
        <div className="sum"><span>Subtotal</span><b>{money(subtotal)}</b></div>
        <div className="sum muted"><span>Shipping</span><span>{subtotal >= FREE_SHIPPING ? "Free" : money(7)}</span></div>
        <div className="sum total"><span>Total</span><b>{money(subtotal + shipCost(subtotal, "standard"))}</b></div>
        <Link className="btn big full" href="/checkout/">Checkout</Link>
        <Link className="link-arrow" href="/menu/">Keep shopping</Link>
      </aside>
    </div>
  );
}

const FIELDS = [
  { id: "email", label: "Email", type: "email", auto: "email", wide: true },
  { id: "first", label: "First name", type: "text", auto: "given-name" },
  { id: "last", label: "Last name", type: "text", auto: "family-name" },
  { id: "address", label: "Address", type: "text", auto: "street-address", wide: true },
  { id: "city", label: "City", type: "text", auto: "address-level2" },
  { id: "zip", label: "Postcode", type: "text", auto: "postal-code" },
  { id: "country", label: "Country", type: "text", auto: "country-name", wide: true },
] as const;
type FieldId = (typeof FIELDS)[number]["id"];

export function CheckoutView() {
  const { lines, subtotal, clear } = useCart();
  const [vals, setVals] = useState<Record<FieldId, string>>({ email: "", first: "", last: "", address: "", city: "", zip: "", country: "" });
  const [errs, setErrs] = useState<Partial<Record<FieldId, boolean>>>({});
  const [method, setMethod] = useState("standard");
  const [done, setDone] = useState<null | { no: string; total: number; email: string }>(null);
  const [scope, run] = useAnimate();
  const ship = shipCost(subtotal, method);
  const total = subtotal + ship;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const bad: Partial<Record<FieldId, boolean>> = {};
    for (const f of FIELDS) if (!vals[f.id].trim()) bad[f.id] = true;
    if (vals.email && !/^\S+@\S+\.\S+$/.test(vals.email)) bad.email = true;
    setErrs(bad);
    if (Object.keys(bad).length) {
      // 10 exaggerated feedback: the whole form shakes "no"
      run(scope.current, { x: [0, -16, 14, -10, 8, -4, 0] }, { duration: 0.5 });
      const first = FIELDS.find((f) => bad[f.id]);
      if (first) document.getElementById(`f-${first.id}`)?.focus();
      return;
    }
    const no = `MO-${Math.floor(10000 + Math.random() * 89999)}`;
    setDone({ no, total, email: vals.email });
    clear();
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    burst(r.left + r.width / 2, Math.max(120, r.top + 120), 22, 160, 18);
  };

  if (done)
    return (
      <motion.div className="confirm" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
        <motion.div className="confirm-stamp" initial={{ scale: 3, rotate: -30, opacity: 0 }} animate={{ scale: 1, rotate: -8, opacity: 1 }} transition={{ type: "spring", stiffness: 380, damping: 13, delay: 0.2 }}>
          <MochiBlob flavour="strawberry" face="wow" />
        </motion.div>
        <p className="kicker mono">Order {done.no}</p>
        <h2 className="h2">Arigatō! Your mochi is <em>on its way</em>.</h2>
        <p>We&apos;ll pound it fresh tomorrow morning and email <b>{done.email}</b> when it&apos;s packed. Total: <b>{money(done.total)}</b>. Eat slowly ♡</p>
        <p className="demo-note mono">Demo store — no payment was taken and nothing will ship.</p>
        <div className="row-btns">
          <Link className="btn" href="/story/">Read our story</Link>
          <Link className="btn ghost" href="/menu/">Back to the menu</Link>
        </div>
      </motion.div>
    );

  if (!lines.length)
    return (
      <div className="empty big-empty">
        <p>Your bag is empty, so there&apos;s nothing to check out yet.</p>
        <Link className="btn" href="/menu/">See the menu</Link>
      </div>
    );

  return (
    <div className="checkout">
      <form ref={scope} className="co-form" onSubmit={submit} noValidate>
        <h2 className="co-h">Delivery</h2>
        <div className="fields">
          {FIELDS.map((f) => (
            <label key={f.id} className={`fld ${"wide" in f && f.wide ? "wide" : ""} ${errs[f.id] ? "err" : ""}`}>
              <span className="mono">{f.label}</span>
              <input id={`f-${f.id}`} type={f.type} autoComplete={f.auto} value={vals[f.id]} aria-invalid={!!errs[f.id]} onChange={(e) => { setVals({ ...vals, [f.id]: e.target.value }); if (errs[f.id]) setErrs({ ...errs, [f.id]: false }); }} />
              <AnimatePresence>{errs[f.id] && <motion.small initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>{f.id === "email" && vals.email ? "That email doesn't look right" : "Required"}</motion.small>}</AnimatePresence>
            </label>
          ))}
        </div>
        <h2 className="co-h">Shipping</h2>
        <div className="ship-opts" role="radiogroup" aria-label="Shipping method">
          {[
            { id: "standard", t: "Next-day chilled delivery", d: "Packed with ice packs", c: subtotal >= FREE_SHIPPING ? "Free" : money(7) },
            { id: "pickup", t: "Pick up in shop", d: "Ready from 10 a.m. at Maple Street", c: "Free" },
            { id: "express", t: "Same-day local", d: "Order before 11 a.m.", c: money(12) },
          ].map((o) => (
            <button type="button" role="radio" aria-checked={method === o.id} key={o.id} className={`ship-opt ${method === o.id ? "on" : ""}`} onClick={() => setMethod(o.id)}>
              <i aria-hidden="true">{method === o.id && <motion.b layoutId="ship-dot" transition={{ type: "spring", stiffness: 700, damping: 30 }} />}</i>
              <span><b>{o.t}</b><small>{o.d}</small></span>
              <em>{o.c}</em>
            </button>
          ))}
        </div>
        <p className="demo-note mono">This is a demo store: no payment details are collected and no order is sent.</p>
        <motion.button className="btn big full" type="submit" whileTap={{ scaleY: 0.86, scaleX: 1.04 }}>Place order — {money(total)}</motion.button>
      </form>

      <aside className="summary">
        <h2 className="co-h">Order summary</h2>
        <ul className="lines mini">
          {lines.map((l) => (
            <li key={l.id}>
              <LineThumb l={l} />
              <div className="line-i"><b>{lineName(l)}</b><span className="mono">{l.opt} × {l.qty}</span></div>
              <span className="price">{money(l.price * l.qty)}</span>
            </li>
          ))}
        </ul>
        <div className="sum"><span>Subtotal</span><span>{money(subtotal)}</span></div>
        <div className="sum"><span>Shipping</span><span>{ship === 0 ? "Free" : money(ship)}</span></div>
        <div className="sum total"><span>Total</span><b>{money(total)}</b></div>
      </aside>
    </div>
  );
}
