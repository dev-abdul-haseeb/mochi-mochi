"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { SHOPS } from "@/lib/content";
import { img } from "@/lib/site";

type Shop = (typeof SHOPS)[number];
const fmt = (h: number) => `${h > 12 ? h - 12 : h} ${h >= 12 ? "p.m." : "a.m."}`;

function openState(s: Shop, now: Date) {
  const d = now.getDay();
  const [o, c] = d === 0 || d === 6 ? s.hours.weekend : s.hours.weekdays;
  const h = now.getHours() + now.getMinutes() / 60;
  return { open: h >= o && h < c, o, c };
}

export default function Visit() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const id = window.setInterval(() => setNow(new Date()), 60000);
    return () => window.clearInterval(id);
  }, []);
  return (
    <div className="visit">
      {SHOPS.map((s, i) => {
        const st = now ? openState(s, now) : null;
        return (
          <motion.article id={s.slug} key={s.slug} className={`visit-card v${i}`} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.8, delay: i * 0.08 }}>
            <div className="visit-img"><img src={img(s.photo)} alt={`${s.name} shop`} loading={i ? "lazy" : "eager"} /></div>
            <div className="visit-i">
              <p className="eyebrow"><span className="dot" />{s.kind}</p>
              <h2>{s.name}</h2>
              <p>{s.blurb}</p>
              <dl className="visit-dl">
                <div><dt>Address</dt><dd>{s.address}</dd></div>
                <div><dt>Mon–Fri</dt><dd>{fmt(s.hours.weekdays[0])} – {fmt(s.hours.weekdays[1])}</dd></div>
                <div><dt>Sat–Sun</dt><dd>{fmt(s.hours.weekend[0])} – {fmt(s.hours.weekend[1])}</dd></div>
              </dl>
              {st && <p className={`open-now ${st.open ? "yes" : "no"}`}><i />{st.open ? `Open now · until ${fmt(st.c)}` : `Closed now · opens ${fmt(st.o)}`}</p>}
              <ul className="feat">{s.features.map((f) => <li key={f}>{f}</li>)}</ul>
            </div>
          </motion.article>
        );
      })}
    </div>
  );
}
