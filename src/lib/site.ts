export const SITE_NAME = "Mochi Mochi";
// Placeholder domain — replace with the real one before deploying (used for canonicals, sitemap, OG).
export const SITE_URL = "https://mochi-mochi-eight.vercel.app/";
export const SITE_DESCRIPTION =
  "Hand-made Japanese mochi, daifuku, dango and wagashi, pounded fresh every morning. Build your own gift box, order for pickup or delivery, or visit our two dessert shops.";
export const CONTACT_EMAIL = "hello@mochimochi.example";
export const FREE_SHIPPING = 45;

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/menu/", label: "Menu" },
  { href: "/build-a-box/", label: "Build a box" },
  { href: "/visit/", label: "Visit" },
  { href: "/story/", label: "Our story" },
  { href: "/faq/", label: "FAQ" },
];

/** Photos are self-hosted in /public/images so they never depend on a third-party CDN. */
export const img = (id: string) => `/images/${id}.jpg`;

export const PHOTOS = {
  hero: "1706350091276-ba994c35cd99",
  sakura: "1553750294-2f8dfcc86439",
  pounding: "1770239537575-d820db0824f5",
  shaping: "1786080125920-50c7e59811b1",
  syrup: "1783311388363-ba5614b9184b",
  giftBox: "1744722974814-bd747a147904",
  handBox: "1732806685362-934910b7e1b6",
  shopCorner: "1760243875150-89d24451a06c",
  teaHouse: "1646789263151-65a70455cd9e",
  dangoLatte: "1783311392897-dd9167b50a85",
  matchaPour: "1631308491952-040f80133535",
} as const;

export const OG = { url: "/og.png", width: 1200, height: 630, alt: "Mochi Mochi — hand-made Japanese mochi, pounded fresh every morning" };

/** Kawaii pastel palette, each named after a flavour. */
export const INK = {
  strawberry: "#f4a6b8",
  sakura: "#f9cfd9",
  matcha: "#a9c98a",
  yuzu: "#f6d56b",
  ube: "#c9b6e8",
  kinako: "#e3c08d",
  sesame: "#4b4043",
  cocoa: "#8a5a44",
  rice: "#fff8ef",
  ink: "#3b2a2e",
} as const;
export type InkName = keyof typeof INK;
