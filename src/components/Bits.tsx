"use client";

import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { animate, motion, useInView } from "motion/react";
import { img } from "@/lib/site";

/** Photo with a warm, slightly faded catalogue grade. The figure observes the viewport; the inner layer wipes up. */
export function Photo({ id, alt, className = "", ratio, arch = false, priority = false }: { id: string; alt: string; className?: string; ratio?: string; arch?: boolean; priority?: boolean }) {
  const [failed, setFailed] = useState(false);
  return (
    <motion.figure className={`photo ${arch ? "arch" : ""} ${className}`} style={ratio ? { aspectRatio: ratio } : undefined} initial="hide" whileInView="show" viewport={{ once: true, amount: 0.15 }}>
      <motion.div className="photo-in" variants={{ hide: { clipPath: "inset(100% 0 0 0)" }, show: { clipPath: "inset(0% 0 0 0)" } }} transition={{ duration: 1.1, ease: [0.65, 0.05, 0.36, 1] }}>
        {!failed && <img src={img(id)} alt={alt} loading={priority ? "eager" : "lazy"} decoding="async" onError={() => setFailed(true)} />}
      </motion.div>
    </motion.figure>
  );
}

export function PageHero({ kicker, title, lede, children, art }: { kicker: string; title: string; lede?: string; children?: ReactNode; art?: ReactNode }) {
  const words = title.split(" ");
  return (
    <section className="page-hero">
      <div className="ph-copy">
        <p className="eyebrow mono"><span className="dot" />{kicker}</p>
        <h1 className="ph-h">
          {words.map((w, i) => (
            // the space sits between the clipping spans so inline-block can't swallow it
            <Fragment key={i}>
              {i > 0 && " "}
              <span className="ph-w">
                <motion.span initial={{ y: "110%" }} animate={{ y: "0%" }} transition={{ duration: 0.9, delay: 0.1 + i * 0.07, ease: [0.16, 1, 0.3, 1] }}>
                  {w}
                </motion.span>
              </span>
            </Fragment>
          ))}
        </h1>
        {lede && (
          <motion.p className="ph-lede" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45, duration: 0.8 }}>
            {lede}
          </motion.p>
        )}
        {children}
      </div>
      {art && <div className="ph-art">{art}</div>}
    </section>
  );
}

export function CountUp({ to, suffix = "", decimals = 0, grouping = true }: { to: number; suffix?: string; decimals?: number; grouping?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  useEffect(() => {
    if (!inView || !ref.current) return;
    const el = ref.current;
    const c = animate(0, to, { duration: 1.8, ease: [0.65, 0.05, 0.36, 1], onUpdate: (v) => (el.textContent = v.toLocaleString("en-US", { maximumFractionDigits: decimals, minimumFractionDigits: decimals, useGrouping: grouping }) + suffix) });
    return () => c.stop();
  }, [inView, to, suffix, decimals, grouping]);
  return <span ref={ref}>{(0).toFixed(decimals)}{suffix}</span>;
}

