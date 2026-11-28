import type { CSSProperties } from "react";
import { FLAVOURS, type FlavourId, type Product } from "@/lib/products";
import { img } from "@/lib/site";

export const INKC = "#3b2a2e";

export function ProductImage({ p, className = "", eager = false }: { p: Product; className?: string; eager?: boolean }) {
  return <img className={`p-img ${className}`} src={img(p.photo)} alt={p.name} loading={eager ? "eager" : "lazy"} decoding="async" />;
}

/** A round, squishy mochi with a little kawaii face. */
export function MochiBlob({ flavour, face = "happy", className = "", style }: { flavour: FlavourId; face?: "happy" | "sleepy" | "wow"; className?: string; style?: CSSProperties }) {
  const f = FLAVOURS.find((x) => x.id === flavour)!;
  const dark = flavour === "sesame" || flavour === "cocoa";
  const line = dark ? "#fff8ef" : INKC;
  return (
    <svg viewBox="0 0 100 86" className={`blob ${className}`} style={style} aria-hidden="true">
      <defs>
        {/* clay shading: a glossy top-left highlight fading into a deeper underside */}
        <radialGradient id={`mg-${f.id}`} cx="38%" cy="30%" r="75%">
          <stop offset="0" stopColor="#fff" stopOpacity=".95" />
          <stop offset=".28" stopColor={f.body} />
          <stop offset="1" stopColor={f.dust} />
        </radialGradient>
      </defs>
      <ellipse cx="50" cy="81" rx="36" ry="5" fill="#a04a64" opacity=".18" />
      <path d="M8 58C8 30 26 12 50 12S92 30 92 58C92 72 80 80 50 80S8 72 8 58Z" fill={`url(#mg-${f.id})`} />
      <path d="M22 30C28 22 38 18 46 18" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".7" />
      {[[30, 40], [64, 34], [72, 56], [40, 64], [56, 52]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="1.6" fill={f.dust} />)}
      {face === "sleepy" ? (
        <>
          <path d="M36 50q4 3 8 0M56 50q4 3 8 0" fill="none" stroke={line} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M47 58q3 2 6 0" fill="none" stroke={line} strokeWidth="2.2" strokeLinecap="round" />
        </>
      ) : face === "wow" ? (
        <>
          <circle cx="40" cy="49" r="3.4" fill={line} /><circle cx="60" cy="49" r="3.4" fill={line} />
          <ellipse cx="50" cy="59" rx="3.4" ry="4" fill={line} />
        </>
      ) : (
        <>
          <path d="M36 51q4 -5 8 0M56 51q4 -5 8 0" fill="none" stroke={line} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M45 57q5 5 10 0" fill="none" stroke={line} strokeWidth="2.4" strokeLinecap="round" />
        </>
      )}
      <ellipse cx="30" cy="58" rx="6" ry="3.5" fill="#f48aa3" opacity=".55" />
      <ellipse cx="70" cy="58" rx="6" ry="3.5" fill="#f48aa3" opacity=".55" />
    </svg>
  );
}

export function Petal({ className = "", style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 24 24" className={`petal ${className}`} style={style} aria-hidden="true">
      <path d="M12 23C6 19 3 13 4.5 7.5 6 3 9.5 1.5 11 4.5L12 6.5 13 4.5C14.5 1.5 18 3 19.5 7.5 21 13 18 19 12 23Z" />
    </svg>
  );
}

/** A falling-blossom layer. Positions are deterministic so server and client match. */
export function Petals({ n = 18, className = "" }: { n?: number; className?: string }) {
  return (
    <div className={`petals ${className}`} aria-hidden="true">
      {Array.from({ length: n }, (_, i) => (
        <Petal key={i} style={{ left: `${(i * 37.7) % 100}%`, animationDelay: `${-((i * 1.9) % 12)}s`, animationDuration: `${9 + (i % 5) * 1.6}s`, ["--s" as string]: 0.55 + ((i * 7) % 10) / 14, ["--sway" as string]: `${20 + (i % 4) * 14}px` }} />
      ))}
    </div>
  );
}

/** Round sticker with a flower edge. */
export function Sticker({ children, tone = "#f6d56b", className = "" }: { children: React.ReactNode; tone?: string; className?: string }) {
  const pts = Array.from({ length: 24 }, (_, i) => {
    const a = (i / 24) * Math.PI * 2;
    const r = i % 2 ? 46 : 50;
    return `${(50 + Math.cos(a) * r).toFixed(2)},${(50 + Math.sin(a) * r).toFixed(2)}`;
  }).join(" ");
  return (
    <span className={`sticker ${className}`}>
      <svg viewBox="0 0 100 100" aria-hidden="true"><polygon points={pts} fill={tone} /></svg>
      <span>{children}</span>
    </span>
  );
}
