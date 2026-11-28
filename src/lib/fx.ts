/* Shared motion helpers — Web Animations API for fire-and-forget particles. */

/** A coffee bean drawn on a 24×24 grid: an oval with the centre crease. */
/** A sakura petal on a 24×24 grid (the notch at the tip is what makes it a cherry petal). */
export const BEAN = `<path d="M12 23C6 19 3 13 4.5 7.5 6 3 9.5 1.5 11 4.5L12 6.5 13 4.5C14.5 1.5 18 3 19.5 7.5 21 13 18 19 12 23Z"/>`;
const COLORS = ["#f4a6b8", "#f9cfd9", "#a9c98a", "#f6d56b", "#c9b6e8"];

export const prefersReduced = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** 10 · Exaggerated feedback — sakura petals spray out and fall on curved paths (07 arcs). */
export function burst(x: number, y: number, n = 12, spread = 80, size = 14) {
  if (prefersReduced()) return;
  for (let i = 0; i < n; i++) {
    const el = document.createElement("span");
    el.className = "burst";
    const s = size * (0.6 + Math.random() * 0.8);
    el.style.width = el.style.height = `${s}px`;
    el.innerHTML = `<svg viewBox="0 0 24 24" fill="${COLORS[i % COLORS.length]}">${BEAN}</svg>`;
    document.body.appendChild(el);
    const a = (Math.PI * 2 * i) / n + Math.random() * 0.5;
    const d = spread * (0.6 + Math.random() * 0.7);
    const dx = Math.cos(a) * d;
    const dy = Math.sin(a) * d;
    el.animate(
      [
        { transform: `translate(${x}px, ${y}px) scale(0) rotate(0deg)`, opacity: 1 },
        { transform: `translate(${x + dx * 0.8}px, ${y + dy * 0.8 - 24}px) scale(1.15) rotate(160deg)`, opacity: 1, offset: 0.45 },
        { transform: `translate(${x + dx}px, ${y + dy + 50}px) scale(0.2) rotate(300deg)`, opacity: 0 },
      ],
      { duration: 800 + Math.random() * 300, easing: "cubic-bezier(.16,1,.3,1)" }
    ).onfinish = () => el.remove();
  }
}

/** 07 · Arcs — X travels evenly while Y rises then falls, so the petal flies a parabola into the bag. */
export function flyTo(from: Element, to: Element, color: string): Promise<void> {
  return new Promise((resolve) => {
    const a = from.getBoundingClientRect();
    const b = to.getBoundingClientRect();
    const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
    const x0 = clamp(a.left + a.width / 2, 24, window.innerWidth - 24);
    const y0 = clamp(a.top + a.height / 2, 60, window.innerHeight - 40);
    const dx = b.left + b.width / 2 - x0;
    const dy = b.top + b.height / 2 - y0;
    const outer = document.createElement("div");
    outer.className = "fly";
    outer.style.left = `${x0}px`;
    outer.style.top = `${y0}px`;
    outer.innerHTML = `<div class="fly-dot"><svg viewBox="0 0 24 24" fill="${color}">${BEAN}</svg></div>`;
    document.body.appendChild(outer);
    const inner = outer.firstElementChild as HTMLElement;
    const D = prefersReduced() ? 1 : 850;
    outer.animate([{ transform: "translateX(0)" }, { transform: `translateX(${dx}px)` }], { duration: D, easing: "cubic-bezier(.4,0,.6,1)", fill: "forwards" });
    // the arc rises above both ends but never leaves the top of the screen
    const peak = Math.max(Math.min(0, dy) - 120, 44 - y0);
    inner.animate(
      [
        { transform: "translateY(0) scale(1) rotate(0deg)", easing: "cubic-bezier(.2,.7,.4,1)" },
        { transform: `translateY(${peak}px) scale(1.6) rotate(200deg)`, offset: 0.42, easing: "cubic-bezier(.6,0,.8,.3)" },
        { transform: `translateY(${dy}px) scale(.5, .8) rotate(400deg)` },
      ],
      { duration: D, fill: "forwards" }
    ).onfinish = () => {
      outer.remove();
      resolve();
    };
  });
}

export const money = (n: number) => `$${n.toFixed(2).replace(/\.00$/, "")}`;
