"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useAnimate, type PanInfo } from "motion/react";
import { SUB_SLUG, useCart } from "@/lib/cart";
import { burst, money } from "@/lib/fx";
import { BOX_SIZES, FLAVOURS, type FlavourId } from "@/lib/products";
import { MochiBlob } from "./Art";

type Slot = FlavourId | null;

export default function BoxBuilder() {
  const { add } = useCart();
  const [sizeI, setSizeI] = useState(0);
  const size = BOX_SIZES[sizeI];
  const [slots, setSlots] = useState<Slot[]>(Array(BOX_SIZES[0].n).fill(null));
  const [closed, setClosed] = useState(false);
  const [boxScope, run] = useAnimate();
  const trayRef = useRef<HTMLDivElement>(null);

  const filled = slots.filter(Boolean).length;
  const full = filled === size.n;

  const setSize = (i: number) => {
    setSizeI(i);
    setClosed(false);
    setSlots((cur) => {
      const n = BOX_SIZES[i].n;
      const kept = cur.filter(Boolean).slice(0, n);
      return [...kept, ...Array(n - kept.length).fill(null)];
    });
  };

  const put = (f: FlavourId, at?: number) => {
    if (closed) return;
    setSlots((cur) => {
      const next = [...cur];
      const i = at != null && next[at] == null ? at : next.findIndex((s) => s == null);
      if (i === -1) {
        // 10 exaggerated feedback: a full box shakes its head
        if (boxScope.current) run(boxScope.current, { x: [0, -10, 9, -6, 4, 0] }, { duration: 0.4 });
        return cur;
      }
      next[i] = f;
      return next;
    });
  };
  const removeAt = (i: number) => !closed && setSlots((cur) => cur.map((s, k) => (k === i ? null : s)));
  const surprise = () => {
    if (closed) return;
    setSlots((cur) => cur.map((s, i) => s ?? FLAVOURS[(i * 5 + filled * 3) % FLAVOURS.length].id));
  };

  // Drop a dragged mochi onto the slot under the pointer, or the next free slot if it lands on the box.
  const onDrop = (f: FlavourId, info: PanInfo) => {
    const el = document.elementFromPoint(info.point.x - window.scrollX, info.point.y - window.scrollY);
    const slot = el?.closest<HTMLElement>("[data-slot]");
    if (slot) return put(f, Number(slot.dataset.slot));
    if (el && trayRef.current?.contains(el)) put(f);
  };

  const closeAndAdd = async () => {
    if (!full || !boxScope.current) return;
    setClosed(true);
    // 02 anticipation: the box crouches before the lid slams; 01 squash on impact
    await run(boxScope.current, { scaleY: [1, 0.9, 1.06, 0.97, 1], scaleX: [1, 1.06, 0.97, 1.02, 1] }, { duration: 0.7, delay: 0.45 });
    const counts = FLAVOURS.map((f) => ({ f, n: slots.filter((s) => s === f.id).length })).filter((x) => x.n);
    const opt = `${size.label}: ${counts.map((c) => `${c.n} ${c.f.name.toLowerCase()}`).join(", ")}`;
    add({ slug: SUB_SLUG, name: "Mochi box", opt, price: size.price, color: "#f4a6b8" }, 1, boxScope.current);
    const r = boxScope.current.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + 40, 16, 120, 16);
  };
  const another = () => {
    setClosed(false);
    setSlots(Array(size.n).fill(null));
  };

  return (
    <div className="builder">
      <div className="b-side">
        <div className="b-size" role="radiogroup" aria-label="Box size">
          {BOX_SIZES.map((b, i) => (
            <button key={b.n} role="radio" aria-checked={sizeI === i} className={`b-size-btn ${sizeI === i ? "on" : ""}`} onClick={() => setSize(i)}>
              {sizeI === i && <motion.span layoutId="size-ink" className="size-ink" transition={{ type: "spring", stiffness: 600, damping: 34 }} />}
              <span><b>{b.label}</b><small>{money(b.price)}</small></span>
            </button>
          ))}
        </div>
        <p className="b-help">Tap a flavour to add it, or drag it into a spot in the box. Tap a mochi in the box to take it out.</p>
        <div className="palette">
          {FLAVOURS.map((f) => (
            <motion.button
              key={f.id}
              className="flav"
              drag
              dragSnapToOrigin
              dragElastic={0.6}
              whileDrag={{ scale: 1.15, zIndex: 20, rotate: -6 }}
              whileTap={{ scaleY: 0.85, scaleX: 1.1 }}
              onTap={() => put(f.id)}
              onDragEnd={(_, info) => onDrop(f.id, info)}
              aria-label={`Add ${f.name}`}
            >
              <MochiBlob flavour={f.id} />
              <b>{f.name}</b>
              <span className="jp">{f.jp}</span>
            </motion.button>
          ))}
        </div>
        <div className="row-btns">
          <button className="chip" onClick={surprise} disabled={full || closed}>✿ Surprise me</button>
          <button className="chip" onClick={another} disabled={!filled && !closed}>Empty the box</button>
        </div>
      </div>

      <aside className="b-box-wrap">
        <div className="b-box" ref={boxScope}>
          <AnimatePresence>
            {closed && (
              <motion.div className="b-lid" initial={{ y: -260, rotate: -8, opacity: 0 }} animate={{ y: [-260, -280, 0, -12, 0], rotate: [-8, -10, 0, 1, 0], opacity: 1 }} exit={{ y: -260, opacity: 0 }} transition={{ duration: 0.9, times: [0, 0.25, 0.7, 0.85, 1], ease: "easeOut" }}>
                <span className="b-ribbon v" /><span className="b-ribbon h" />
                <span className="b-bow">✿</span>
                <span className="b-lid-t jp">もちもち</span>
              </motion.div>
            )}
          </AnimatePresence>
          <div className={`b-tray n${size.n}`} ref={trayRef}>
            {slots.map((s, i) => (
              <button key={i} className={`b-slot ${s ? "full" : ""}`} data-slot={i} onClick={() => s && removeAt(i)} aria-label={s ? `Remove ${s} from spot ${i + 1}` : `Empty spot ${i + 1}`}>
                <AnimatePresence>
                  {s && (
                    <motion.span
                      key={s + i}
                      className="b-mochi"
                      initial={{ y: -90, scaleY: 1.35, scaleX: 0.8, opacity: 0 }}
                      animate={{ y: [-90, 0, 0, 0], scaleY: [1.35, 0.68, 1.1, 1], scaleX: [0.8, 1.25, 0.95, 1], opacity: [0, 1, 1, 1] }}
                      exit={{ scale: [1, 1.2, 0], opacity: [1, 1, 0], transition: { duration: 0.25 } }}
                      transition={{ duration: 0.6, times: [0, 0.45, 0.75, 1], ease: "easeOut" }}
                    >
                      <MochiBlob flavour={s} face={i % 4 === 3 ? "sleepy" : "happy"} />
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            ))}
          </div>
        </div>
        <div className="b-sum">
          <div className="b-meter" aria-label={`${filled} of ${size.n} spots filled`}>
            <motion.i animate={{ width: `${(filled / size.n) * 100}%` }} transition={{ type: "spring", stiffness: 200, damping: 20 }} />
          </div>
          <p className="b-status">{closed ? "Boxed up and in your bag ♡" : full ? "Your box is full! Close it up." : `${filled} of ${size.n} chosen`}</p>
          {closed ? (
            <button className="btn big full" onClick={another}>Build another box</button>
          ) : (
            <motion.button className="btn big full" disabled={!full} onClick={closeAndAdd} whileTap={{ scaleY: 0.88, scaleX: 1.04 }}>
              Close the lid &amp; add — {money(size.price)}
            </motion.button>
          )}
        </div>
      </aside>
    </div>
  );
}
