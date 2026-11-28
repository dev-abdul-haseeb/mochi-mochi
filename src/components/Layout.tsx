"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { AnimatePresence, MotionConfig, motion, stagger, useAnimate, } from "motion/react";
import { CartProvider, useCart } from "@/lib/cart";
import { NAV } from "@/lib/site";

/* ---------- Providers: smooth scroll + motion prefs + bag ---------- */
let lenisRef: Lenis | null = null;

export function Providers({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.1, anchors: { offset: -90 } });
    lenisRef = lenis;
    let id = 0;
    const raf = (t: number) => {
      lenis.raf(t);
      id = requestAnimationFrame(raf);
    };
    id = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(id);
      lenis.destroy();
      lenisRef = null;
    };
  }, []);
  useEffect(() => {
    lenisRef?.scrollTo(0, { immediate: true });
  }, [pathname]);
  return (
    <MotionConfig reducedMotion="user">
      <CartProvider>{children}</CartProvider>
    </MotionConfig>
  );
}

/** Mochi mascot + wordmark. */
export function Logo() {
  return (
    <span className="logo-mark">
      <svg viewBox="0 0 44 40" aria-hidden="true">
        <path d="M3 27C3 14 11 6 22 6S41 14 41 27C41 34 35 37 22 37S3 34 3 27Z" fill="#ffe1e8" stroke="#3b2a2e" strokeWidth="2.4" />
        <path d="M15 24q2-2.6 4 0M25 24q2-2.6 4 0" fill="none" stroke="#3b2a2e" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M20 28q2 2 4 0" fill="none" stroke="#3b2a2e" strokeWidth="1.8" strokeLinecap="round" />
        <ellipse cx="12" cy="28" rx="3" ry="1.8" fill="#f48aa3" opacity=".7" />
        <ellipse cx="32" cy="28" rx="3" ry="1.8" fill="#f48aa3" opacity=".7" />
        <path d="M27 6c2-4 7-5 9-2-3 0-6 1-9 2Z" fill="#a9c98a" stroke="#3b2a2e" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
      <span>Mochi Mochi<small>もちもち</small></span>
    </span>
  );
}

/* ---------- Theme toggle: the sun sets into a moon (04 pose to pose) ---------- */
export function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => setDark(document.documentElement.dataset.theme === "dark"), []);
  const flip = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.theme = next ? "dark" : "light";
    try { localStorage.setItem("atlas-theme", next ? "dark" : "light"); } catch {}
  };
  return (
    <motion.button className="theme-t" onClick={flip} whileTap={{ scale: 0.85 }} aria-label={dark ? "Switch to light theme" : "Switch to dark theme"} aria-pressed={dark}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <mask id="moon-cut">
          <rect width="24" height="24" fill="white" />
          <motion.circle r="7" fill="black" initial={false} animate={{ cx: dark ? 16 : 30, cy: dark ? 8 : 0 }} transition={{ type: "spring", stiffness: 300, damping: 20 }} />
        </mask>
        <motion.circle cx="12" cy="12" fill="currentColor" mask="url(#moon-cut)" initial={false} animate={{ r: dark ? 8 : 5 }} transition={{ type: "spring", stiffness: 300, damping: 18 }} />
        <motion.g stroke="currentColor" strokeWidth="2" strokeLinecap="round" initial={false} animate={{ opacity: dark ? 0 : 1, rotate: dark ? -90 : 0, scale: dark ? 0.4 : 1 }} style={{ originX: "12px", originY: "12px" }}>
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
            const r = (a * Math.PI) / 180;
            return <line key={a} x1={Math.round((12 + Math.cos(r) * 8) * 100) / 100} y1={Math.round((12 + Math.sin(r) * 8) * 100) / 100} x2={Math.round((12 + Math.cos(r) * 10.5) * 100) / 100} y2={Math.round((12 + Math.sin(r) * 10.5) * 100) / 100} />;
          })}
        </motion.g>
      </svg>
    </motion.button>
  );
}

/* ---------- Nav ---------- */
export function Nav() {
  const { count, cartRef, setOpen } = useCart();
  const pathname = usePathname();
  const [hover, setHover] = useState<string | null>(null);
  const [menu, setMenu] = useState(false);
  const [scope, run] = useAnimate();
  useEffect(() => setMenu(false), [pathname]);
  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    window.addEventListener("keydown", onKey);
    document.documentElement.classList.add("locked");
    lenisRef?.stop();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.classList.remove("locked");
      lenisRef?.start();
    };
  }, [menu]);
  // Tapping a link to the page you're already on doesn't change the pathname, so every link closes the menu itself.
  const closeMenu = () => setMenu(false);
  useEffect(() => {
    if (menu && scope.current) {
      // 02 anticipation + 07 arcs: links dip, then swing up into place on a curve
      run(".m-link", { opacity: [0, 1], y: [70, 10, 0], x: [-30, 0, 0], rotate: [-6, 1.5, 0] }, { duration: 0.6, delay: stagger(0.05, { startDelay: 0.15 }), ease: [0.16, 1, 0.3, 1] });
    }
  }, [menu, run, scope]);
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href.replace(/\/$/, "")));

  return (
    <>
      <motion.header className="nav" initial={{ y: -30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: pathname === "/" ? 1.2 : 0.05, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
        <Link className="logo" href="/" aria-label="Mochi Mochi home" onClick={closeMenu}>
          <Logo />
        </Link>
        <nav className="links" aria-label="Main" onMouseLeave={() => setHover(null)}>
          {NAV.map((n) => {
            const active = isActive(n.href);
            return (
              <Link key={n.href} href={n.href} onMouseEnter={() => setHover(n.href)} className={active ? "active" : ""} aria-current={active ? "page" : undefined}>
                {/* 09 snappy timing — a stiff spring snaps the ink block between links */}
                {hover === n.href && <motion.span layoutId="navpill" className="nav-pill" transition={{ type: "spring", stiffness: 900, damping: 40 }} />}
                <span>{n.label}</span>
              </Link>
            );
          })}
        </nav>
        <div className="nav-r">
          <button className="cart" ref={cartRef} onClick={() => { setMenu(false); setOpen(true); }} aria-label={`Open bag, ${count} items`}>
            <span className="cart-t">Bag</span>
            <motion.span key={count} className="badge" initial={{ scale: count ? 0.2 : 1 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 600, damping: 12 }}>{count}</motion.span>
          </button>
          <button className={`burger ${menu ? "x" : ""}`} onClick={() => setMenu((m) => !m)} aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu}>
            <i /><i />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {menu && (
          <motion.div ref={scope} className="m-menu" initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }} exit={{ clipPath: "inset(0 0 100% 0)" }} transition={{ duration: 0.55, ease: [0.65, 0.05, 0.36, 1] }}>
            <nav aria-label="Mobile">
              {NAV.map((n, i) => (
                <Link key={n.href} href={n.href} className={`m-link ${isActive(n.href) ? "active" : ""}`} onClick={closeMenu}>
                  <small className="mono">0{i + 1}</small>{n.label}
                </Link>
              ))}
              <Link href="/cart/" className="m-link" onClick={closeMenu}><small className="mono">0{NAV.length + 1}</small>Bag ({count})</Link>
            </nav>
            <p className="m-foot mono">Pounded fresh every morning · Free delivery over $45</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ---------- Section head (06 slow in / slow out) ---------- */
export function SectionHead({ no, kicker, title, hint, as = "h2", action }: { no?: string; kicker: string; title: ReactNode; hint?: string; as?: "h1" | "h2"; action?: ReactNode }) {
  const H = as;
  return (
    <motion.div className="head" initial={{ opacity: 0, y: 46 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.95, ease: [0.65, 0.05, 0.36, 1] }}>
      <div className="head-l">
        <p className="eyebrow mono"><span className="dot" />{no && <b>{no}</b>}{kicker}</p>
        <H className="h2">{title}</H>
        {hint && <p className="hint">{hint}</p>}
      </div>
      {action}
    </motion.div>
  );
}

export function Reveal({ children, delay = 0, className = "", y = 46 }: { children: ReactNode; delay?: number; className?: string; y?: number }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.9, ease: [0.65, 0.05, 0.36, 1], delay }}>
      {children}
    </motion.div>
  );
}

/* ---------- Ticker ---------- */
export function Marquee({ items, variant = "", reverse = false }: { items: string[]; variant?: string; reverse?: boolean }) {
  const row = [...items, ...items, ...items, ...items];
  return (
    <div className={`marquee ${variant}`} aria-hidden="true">
      <div className={`track-m ${reverse ? "rev" : ""}`}>
        {row.map((t, i) => (
          <span key={i}>{t}<svg viewBox="0 0 24 24" className="pine" aria-hidden="true"><path d="M12 23C6 19 3 13 4.5 7.5 6 3 9.5 1.5 11 4.5L12 6.5 13 4.5C14.5 1.5 18 3 19.5 7.5 21 13 18 19 12 23Z" /></svg></span>
        ))}
      </div>
    </div>
  );
}

export function Crumbs({ items }: { items: { href?: string; label: string }[] }) {
  return (
    <nav className="crumbs mono" aria-label="Breadcrumb">
      <ol>
        {items.map((c, i) => (
          <li key={i}>{c.href ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}</li>
        ))}
      </ol>
    </nav>
  );
}

export function Toast() {
  const { toast, setOpen } = useCart();
  return (
    <AnimatePresence>
      {toast && (
        <motion.button className="toast" role="status" onClick={() => setOpen(true)} initial={{ y: 90, x: "-50%", rotate: -4, opacity: 0 }} animate={{ y: 0, x: "-50%", rotate: 0, opacity: 1 }} exit={{ y: 90, x: "-50%", opacity: 0 }} transition={{ type: "spring", stiffness: 520, damping: 22 }}>
          <span className="mono">Added</span>
          <b>{toast}</b>
          <u>View bag</u>
        </motion.button>
      )}
    </AnimatePresence>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="f-top">
        <div className="f-claim">
          <p>Soft, squishy, <em>made this morning.</em></p>
          <span className="mono">Hand-pounded mochi since 2019</span>
        </div>
        <div className="f-cols">
          <div><b className="mono">Menu</b><Link href="/menu/">Everything</Link><Link href="/menu/?cat=mochi">Mochi &amp; daifuku</Link><Link href="/menu/?cat=dango">Dango</Link><Link href="/menu/?cat=wagashi">Wagashi</Link><Link href="/menu/?cat=sips">Sips &amp; soft serve</Link></div>
          <div><b className="mono">Gifts</b><Link href="/build-a-box/">Build a box</Link><Link href="/menu/gift-box/">Gift box of 6</Link><Link href="/faq/#boxes">Gift notes</Link></div>
          <div><b className="mono">Visit</b><Link href="/visit/">Our shops</Link><Link href="/visit/#maple-street">Maple Street</Link><Link href="/visit/#garden-teahouse">Garden Teahouse</Link><Link href="/story/">Our story</Link></div>
          <div><b className="mono">Help</b><Link href="/faq/">FAQ</Link><Link href="/faq/#freshness">Freshness</Link><Link href="/faq/#dietary">Allergens</Link><Link href="/cart/">Your bag</Link></div>
        </div>
      </div>
      <p className="f-word" aria-hidden="true">mochi<em>mochi</em><span className="f-jp">もちもち</span></p>
      <div className="f-fine mono">
        <span>© 2026 Mochi Mochi</span>
        <span>Pounded by hand, every morning</span>
        <span>Eat slowly ♡</span>
      </div>
    </footer>
  );
}
