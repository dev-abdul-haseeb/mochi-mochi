"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, animate, motion, useScroll, useTransform } from "motion/react";
import { CATS, FLAVOURS, PRODUCTS, type FlavourId } from "@/lib/products";
import { REVIEWS, SHOPS, STEPS } from "@/lib/content";
import { img, PHOTOS } from "@/lib/site";
import { MochiBlob, Petals, Sticker } from "./Art";

const EASE = [0.65, 0.05, 0.36, 1] as const;

/* =========================================================
   Hero — minimal: a headline, one photo, one sticker, falling petals
   ========================================================= */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const lines = [["Soft,"], ["squishy,"], ["made", "this"], ["morning."]];
  let k = 0;
  return (
    <section className="hero" ref={ref}>
      <Petals n={16} />
      <div className="hero-copy">
        <motion.p className="eyebrow" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.7 }}>
          <span className="dot" /> Hand-pounded mochi, since 2019
        </motion.p>
        <h1 className="hero-h">
          <span className="sr-only">Mochi Mochi — soft, squishy mochi made this morning</span>
          {lines.map((ln, li) => (
            <span key={li} className={`h-line ${li === 3 ? "it" : ""}`} aria-hidden="true">
              {ln.map((w) => {
                const d = 0.25 + k++ * 0.09;
                return (
                  <span key={w} className="h-wrap">
                    {/* 01 squash & stretch: each word bounces in like a dropped mochi */}
                    <motion.span className="h-word" initial={{ y: "110%", scaleY: 1.35, scaleX: 0.85 }} animate={{ y: ["110%", "0%", "0%", "0%"], scaleY: [1.35, 0.7, 1.1, 1], scaleX: [0.85, 1.2, 0.96, 1] }} transition={{ duration: 0.85, delay: d, times: [0, 0.5, 0.75, 1], ease: "easeOut" }}>
                      {w}
                    </motion.span>
                  </span>
                );
              })}
            </span>
          ))}
        </h1>
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.8, ease: EASE }}>
          <p className="hero-lede">Daifuku, dango and wagashi, wrapped by hand every morning and eaten the same day.</p>
          <div className="hero-cta">
            <Link className="btn" href="/build-a-box/">Build a box</Link>
            <Link className="link-arrow" href="/menu/">See the menu</Link>
          </div>
        </motion.div>
        <span className="hero-jp jp" aria-hidden="true">もちもち</span>
      </div>

      <div className="hero-art">
        <motion.figure className="hero-photo" initial={{ clipPath: "inset(12% 12% 12% 12% round 36px)", rotate: -4 }} animate={{ clipPath: "inset(0% 0% 0% 0% round 36px)", rotate: 0 }} transition={{ duration: 1.3, ease: EASE }}>
          <motion.img src={img(PHOTOS.hero)} alt="Matcha and plain daifuku on a wave-patterned plate beside a teapot" style={{ y }} fetchPriority="high" />
        </motion.figure>
        <motion.div className="hero-sticker" initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: -10 }} transition={{ delay: 1.2, type: "spring", stiffness: 260, damping: 11 }}>
          <Sticker tone="#f6d56b"><b>Fresh at</b><em>6 a.m.</em></Sticker>
        </motion.div>
        {/* 08 secondary action: a little mochi keeps hopping while the rest of the hero sits still */}
        <motion.div className="hero-mascot" initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 1.5, type: "spring", stiffness: 300, damping: 14 }}>
          <MochiBlob flavour="strawberry" className="hop" />
        </motion.div>
      </div>
    </section>
  );
}

/* =========================================================
   Squish — drag and poke a mochi (01 squash & stretch, 05 follow through, 10 exaggeration)
   ========================================================= */
export function Squish() {
  const box = useRef<HTMLDivElement>(null);
  const [flavour, setFlavour] = useState<FlavourId>("strawberry");
  const [count, setCount] = useState(0);
  const [dragging, setDragging] = useState(false);
  const blob = useRef<HTMLDivElement>(null);
  const squish = () => {
    setCount((c) => c + 1);
    if (blob.current) animate(blob.current, { scaleX: [1, 1.45, 0.82, 1.12, 0.96, 1], scaleY: [1, 0.6, 1.25, 0.9, 1.04, 1] }, { duration: 0.75, ease: "easeOut" });
  };
  return (
    <div className="squish">
      <div className="squish-copy">
        <p className="eyebrow"><span className="dot" />Mochi-mochi (adj.)</p>
        <h2 className="h2">Soft, springy and <em>bouncy.</em></h2>
        <p>In Japanese, <b className="jp">もちもち</b> describes exactly this texture: pillowy, stretchy, springing back when you press it. We pound our rice about 400 times to get it just right.</p>
        <p className="squish-hint">Go on — poke it, or drag it around.</p>
        <div className="flav-dots" role="group" aria-label="Flavour">
          {FLAVOURS.map((f) => (
            <button key={f.id} className={`fdot ${flavour === f.id ? "on" : ""}`} style={{ background: f.body }} onClick={() => setFlavour(f.id)} aria-label={f.name} aria-pressed={flavour === f.id} />
          ))}
        </div>
      </div>
      <div className="squish-pad" ref={box}>
        <motion.div
          className="squish-blob"
          drag
          dragConstraints={box}
          dragElastic={0.5}
          dragTransition={{ bounceStiffness: 400, bounceDamping: 12 }}
          onDragStart={() => setDragging(true)}
          onDragEnd={() => { setDragging(false); squish(); }}
          onTap={squish}
          whileDrag={{ scaleX: 0.85, scaleY: 1.18 }}
          data-hot
        >
          <div ref={blob} className="squish-inner">
            <MochiBlob flavour={flavour} face={dragging ? "wow" : count % 3 === 2 ? "sleepy" : "happy"} />
          </div>
        </motion.div>
        {count > 0 && (
          <motion.span className="squish-count" initial={{ y: 10, opacity: 0, scale: 0.6 }} animate={{ y: 0, opacity: 1, scale: 1 }} transition={{ type: "spring", stiffness: 500, damping: 14 }}>
            {/* 09 snappy: only the number pops on each squish */}
            <motion.b key={count} initial={{ scale: 1.8 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 700, damping: 14 }}>{count}</motion.b> {count === 1 ? "squish" : "squishes"}
          </motion.span>
        )}
      </div>
    </div>
  );
}

/* =========================================================
   How it's made — three key poses (04 pose to pose)
   ========================================================= */
export function Steps() {
  return (
    <div className="steps">
      {STEPS.map((s, i) => (
        <motion.article key={s.n} className="step" initial={{ opacity: 0, y: 50, rotate: i === 1 ? 2 : -2 }} whileInView={{ opacity: 1, y: 0, rotate: i === 1 ? 1 : -1 }} viewport={{ once: true, amount: 0.3 }} transition={{ type: "spring", stiffness: 160, damping: 18, delay: i * 0.1 }}>
          <div className="step-img"><img src={img(s.photo)} alt={s.alt} loading="lazy" /></div>
          <span className="step-n">{s.n}</span>
          <p className="jp step-jp">{s.jp}</p>
          <h3>{s.title}</h3>
          <p>{s.text}</p>
        </motion.article>
      ))}
    </div>
  );
}

export function CategoryTiles() {
  const tiles = CATS.filter((c) => c.id !== "all").map((c) => ({ ...c, p: PRODUCTS.find((p) => p.cat === c.id)! }));
  return (
    <div className="tiles">
      {tiles.map((t, i) => (
        <motion.div key={t.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.06, ease: EASE }}>
          <Link href={`/menu/?cat=${t.id}`} className="tile">
            <span className="tile-img"><img src={img(t.p.photo)} alt="" loading="lazy" /></span>
            <span className="tile-jp jp">{t.jp}</span>
            <b>{t.label}</b>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}

export function BoxTeaser() {
  const order: FlavourId[] = ["strawberry", "matcha", "yuzu", "sesame", "ube", "kinako"];
  return (
    <section className="box-teaser">
      <div className="bt-copy">
        <p className="eyebrow"><span className="dot" />Build a box</p>
        <h2 className="h2">Pick six. <em>Or twelve.</em></h2>
        <p>Choose every flavour, arrange them however you like, and we&apos;ll pack it exactly that way — ribbon, note card and all.</p>
        <Link className="btn" href="/build-a-box/">Start your box</Link>
      </div>
      <div className="bt-box" aria-hidden="true">
        {/* the tray watches the viewport; the mochi start above it (clipped), so they can't trigger themselves */}
        <motion.div className="bt-tray" initial="hide" whileInView="show" viewport={{ once: true, amount: 0.4 }}>
          {order.map((f, i) => (
            <motion.div
              key={f}
              className="bt-slot"
              variants={{
                hide: { y: -160, scaleY: 1.3, scaleX: 0.85, opacity: 0 },
                show: { y: [-160, 0, 0, 0], scaleY: [1.3, 0.7, 1.08, 1], scaleX: [0.85, 1.2, 0.97, 1], opacity: [0, 1, 1, 1], transition: { duration: 0.8, delay: 0.2 + i * 0.12, times: [0, 0.55, 0.8, 1], ease: "easeOut" } },
              }}
            >
              <MochiBlob flavour={f} face={i % 3 === 1 ? "sleepy" : "happy"} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export function ShopsTeaser() {
  return (
    <div className="shops-teaser">
      {SHOPS.map((s, i) => (
        <motion.div key={s.slug} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.8, delay: i * 0.1, ease: EASE }}>
          <Link href={`/visit/#${s.slug}`} className="shop-card">
            <span className="shop-img"><img src={img(s.photo)} alt={`${s.name} shop front`} loading="lazy" /></span>
            <span className="shop-kind">{s.kind}</span>
            <b>{s.name}</b>
            <span>{s.address} · open daily from {s.hours.weekdays[0]} a.m.</span>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}

export function Reviews() {
  return (
    <div className="reviews">
      {REVIEWS.map((r, i) => (
        <motion.figure key={r.name} className={`review r${i}`} initial={{ opacity: 0, y: 40, rotate: i % 2 ? 3 : -3 }} whileInView={{ opacity: 1, y: 0, rotate: i % 2 ? 1.5 : -1.5 }} whileHover={{ rotate: 0, y: -6 }} viewport={{ once: true, amount: 0.3 }} transition={{ type: "spring", stiffness: 200, damping: 16, delay: i * 0.08 }}>
          <span className="q" aria-hidden="true">♡</span>
          <blockquote>{r.text}</blockquote>
          <figcaption><b>{r.name}</b> · {r.where}<br />{r.product}</figcaption>
        </motion.figure>
      ))}
    </div>
  );
}

export function Letter() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "err" | "ok">("idle");
  const formRef = useRef<HTMLFormElement>(null);
  return (
    <section className="letter">
      <div>
        <p className="eyebrow"><span className="dot" />Mochi mail</p>
        <h2 className="h2">New flavours, <em>first.</em></h2>
        <p>A short, sweet email when a seasonal mochi lands — sakura in spring, chestnut in autumn — plus first dibs on workshop seats.</p>
      </div>
      <AnimatePresence mode="wait">
        {state === "ok" ? (
          <motion.div key="ok" className="letter-ok" initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 380, damping: 12 }}>
            <MochiBlob flavour="strawberry" face="wow" />
            <p>Yay! You&apos;re on the list.</p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            ref={formRef}
            className={`letter-f ${state === "err" ? "err" : ""}`}
            noValidate
            exit={{ opacity: 0, y: -20 }}
            onSubmit={(e) => {
              e.preventDefault();
              if (!/^\S+@\S+\.\S+$/.test(email)) {
                setState("err");
                if (formRef.current) animate(formRef.current, { x: [0, -14, 12, -8, 5, 0] }, { duration: 0.45 });
                return;
              }
              setState("ok");
            }}
          >
            <label className="sr-only" htmlFor="nl-email">Email address</label>
            <input id="nl-email" type="email" placeholder="you@example.com" autoComplete="email" value={email} onChange={(e) => { setEmail(e.target.value); setState("idle"); }} aria-invalid={state === "err"} />
            <motion.button className="btn" type="submit" whileTap={{ scaleY: 0.84, scaleX: 1.06 }}>Sign me up</motion.button>
            {state === "err" && <small>Please enter a valid email address.</small>}
          </motion.form>
        )}
      </AnimatePresence>
    </section>
  );
}
