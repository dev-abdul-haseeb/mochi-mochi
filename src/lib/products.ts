import { INK, type InkName } from "./site";

export type Cat = "mochi" | "dango" | "baked" | "wagashi" | "sips" | "gifts";

export interface Size {
  label: string;
  price: number;
}
export interface Product {
  slug: string;
  no: number;
  name: string;
  jp: string;
  cat: Cat;
  sizes: Size[];
  option?: { label: string; values: string[] };
  photo: string;
  tags: string[];
  blurb: string;
  description: string;
  allergens: string;
  keeps: string;
  ink: InkName;
  tag?: string;
}

export const CATS: { id: Cat | "all"; label: string; jp: string }[] = [
  { id: "all", label: "Everything", jp: "ぜんぶ" },
  { id: "mochi", label: "Mochi & daifuku", jp: "もち" },
  { id: "dango", label: "Dango", jp: "だんご" },
  { id: "baked", label: "Baked", jp: "やき" },
  { id: "wagashi", label: "Wagashi", jp: "和菓子" },
  { id: "sips", label: "Sips & soft serve", jp: "のみもの" },
  { id: "gifts", label: "Gift boxes", jp: "ギフト" },
];

const packs = (p: number): Size[] => [
  { label: "Single", price: p },
  { label: "Box of 4", price: Math.round(p * 3.7 * 2) / 2 },
  { label: "Box of 8", price: Math.round(p * 7 * 2) / 2 },
];
const one = (p: number): Size[] => [{ label: "One size", price: p }];

const LIST: Omit<Product, "no">[] = [
  {
    slug: "strawberry-daifuku", name: "Strawberry Daifuku", jp: "いちご大福", cat: "mochi", sizes: packs(4.5), photo: "1652536942156-457e44f41732", ink: "strawberry", tag: "Bestseller",
    tags: ["Vegan", "Gluten-free"], allergens: "None of the top 14.", keeps: "Best within 24 h, at room temperature.",
    blurb: "A whole strawberry hugged by sweet bean paste and pillowy mochi.",
    description: "Our first and most-loved sweet. A ripe strawberry wrapped in smooth white bean paste, then in a thin layer of freshly pounded mochi. Bite straight through for the full juicy, chewy, creamy moment.",
  },
  {
    slug: "matcha-daifuku", name: "Matcha Daifuku", jp: "抹茶大福", cat: "mochi", sizes: packs(4.5), photo: "1662726752117-c8b07af3a468", ink: "matcha", tag: "New",
    tags: ["Vegan", "Gluten-free"], allergens: "None of the top 14.", keeps: "Best within 24 h, at room temperature.",
    blurb: "Uji matcha mochi filled with matcha cream and red bean.",
    description: "Ceremonial-grade matcha from Uji kneaded into the mochi, a dusting more on top, and a centre of light matcha cream with a spoon of red bean. Grassy, bittersweet and very green.",
  },
  {
    slug: "ichigo-matcha", name: "Ichigo Matcha Mochi", jp: "いちご抹茶", cat: "mochi", sizes: packs(5), photo: "1724052526175-4a7332bd10e9", ink: "matcha",
    tags: ["Gluten-free"], allergens: "Milk.", keeps: "Best within 24 h, chilled.",
    blurb: "Matcha mochi on a pool of strawberry coulis.",
    description: "A plated favourite from our tea bar: a matcha-dusted mochi with fresh strawberry inside, served on tart strawberry coulis with a mint leaf. Also boxed to take home.",
  },
  {
    slug: "black-sesame-mochi", name: "Black Sesame Mochi", jp: "黒ごまもち", cat: "mochi", sizes: packs(4), photo: "1635355347994-b79177b77e5c", ink: "sesame",
    tags: ["Vegan", "Gluten-free"], allergens: "Sesame.", keeps: "Best within 24 h, at room temperature.",
    blurb: "Toasty, nutty black sesame filling. Grown-up and very moreish.",
    description: "We toast black sesame seeds every morning and grind them into a glossy, nutty paste. Wrapped in mochi and rolled in a whisper of sweet sakura powder.",
  },
  {
    slug: "kinako-mochi", name: "Kinako Mochi", jp: "きなこもち", cat: "mochi", sizes: packs(3.5), photo: "1780313894400-5fbdad159a5e", ink: "kinako",
    tags: ["Vegan", "Gluten-free"], allergens: "Soy.", keeps: "Best on the day.",
    blurb: "Warm mochi tossed in roasted soybean flour and brown sugar syrup.",
    description: "The simplest and maybe the best: just-pounded mochi rolled in kinako — roasted soybean flour that tastes like peanut butter cookies — with a drizzle of kuromitsu syrup.",
  },
  {
    slug: "shiro-daifuku", name: "Classic Shiro Daifuku", jp: "白大福", cat: "mochi", sizes: packs(3.5), photo: "1769123279121-eb3479ba3531", ink: "rice",
    tags: ["Vegan", "Gluten-free"], allergens: "None of the top 14.", keeps: "Best within 24 h, at room temperature.",
    blurb: "Pure white mochi with smooth red bean. The original.",
    description: "Snow-white mochi, dusted with potato starch, around a centre of koshian — silky red bean paste we cook down for six hours. Gentle, comforting and exactly how it's been made for centuries.",
  },
  {
    slug: "chocolate-mochi", name: "Chocolate Mochi", jp: "チョコもち", cat: "mochi", sizes: packs(4.5), photo: "1662499866669-e7cf3acc5e1a", ink: "cocoa",
    tags: ["Gluten-free"], allergens: "Milk, soy.", keeps: "Best within 2 days, chilled.",
    blurb: "Cocoa mochi with a molten dark chocolate ganache centre.",
    description: "For the chocolate people: cocoa-tinted mochi around a soft 70% dark ganache. Let it sit out for ten minutes and the middle goes beautifully gooey.",
  },
  {
    slug: "mochi-trio", name: "Tricolour Mochi Trio", jp: "三色もち", cat: "mochi", sizes: one(12), photo: "1662499866816-4a0985da9f0b", ink: "strawberry",
    tags: ["Gluten-free"], allergens: "Milk, soy.", keeps: "Best within 24 h.",
    blurb: "Strawberry, vanilla and chocolate — one of each, on a plate.",
    description: "A little tasting flight for indecisive people: strawberry, vanilla bean and chocolate mochi, each with its own matching filling. Comes with a pair of bamboo picks.",
  },
  {
    slug: "mitarashi-dango", name: "Mitarashi Dango", jp: "みたらし団子", cat: "dango", sizes: one(5), photo: "1601317266542-4f4abae2cca4", ink: "kinako", tag: "Grilled to order",
    tags: ["Vegan", "Gluten-free"], allergens: "Soy.", keeps: "Eat warm, on the day.",
    blurb: "Grilled rice dumplings glazed in sweet-salty soy syrup.",
    description: "Four chewy dumplings on a skewer, charred over the grill and dipped in a glossy, sticky soy and brown sugar glaze. Sweet, salty, smoky — the street-food classic.",
  },
  {
    slug: "hanami-dango", name: "Hanami Dango", jp: "花見団子", cat: "dango", sizes: one(4.5), photo: "1785594023749-4f8a60f897fb", ink: "sakura",
    tags: ["Vegan", "Gluten-free"], allergens: "None of the top 14.", keeps: "Best on the day.",
    blurb: "The cherry-blossom-picnic dango: pink, white and green.",
    description: "Three colours for spring: sakura pink, plain white and fresh yomogi green. Lightly sweet and made to be eaten under a tree. Seasonal, but we can never take it off the menu.",
  },
  {
    slug: "pastel-dango", name: "Yuzu & Ume Dango", jp: "ゆず梅団子", cat: "dango", sizes: one(5), photo: "1761095596630-0fb9536d4a08", ink: "yuzu",
    tags: ["Vegan", "Gluten-free"], allergens: "None of the top 14.", keeps: "Best on the day.",
    blurb: "Bright yuzu and sweet-tart plum dumplings, glassy and pastel.",
    description: "Our most photographed dango: alternating yuzu-citrus and ume-plum dumplings with a glassy finish. Zingy, fruity, and very pretty on a sunny table.",
  },
  {
    slug: "dorayaki", name: "Honey Dorayaki", jp: "どら焼き", cat: "baked", sizes: packs(4), photo: "1626497132810-f38eb29c5385", ink: "kinako",
    tags: ["Vegetarian"], allergens: "Egg, wheat, milk.", keeps: "Best within 2 days.",
    blurb: "Two fluffy honey pancakes sandwiching sweet red bean.",
    description: "Honey-sweetened castella pancakes cooked on a copper griddle, sandwiched with chunky tsubuan red bean. Soft, bouncy and the perfect thing to pack for later.",
  },
  {
    slug: "taiyaki", name: "Taiyaki", jp: "たい焼き", cat: "baked", sizes: one(4.5), option: { label: "Filling", values: ["Red bean", "Custard", "Matcha cream"] }, photo: "1602030029545-52959ef2927c", ink: "kinako", tag: "Hot",
    tags: ["Vegetarian"], allergens: "Egg, wheat, milk.", keeps: "Eat warm, on the day.",
    blurb: "A crisp, fish-shaped waffle with your choice of filling.",
    description: "Baked to order in cast-iron fish moulds until the edges go crisp and lacy. Choose red bean, vanilla custard or matcha cream. Eat it head first — that's the rule.",
  },
  {
    slug: "nerikiri-set", name: "Seasonal Nerikiri Set", jp: "練り切り", cat: "wagashi", sizes: one(18), photo: "1627308595229-7830a5c91f9f", ink: "ube", tag: "Hand-sculpted",
    tags: ["Vegan", "Gluten-free"], allergens: "None of the top 14.", keeps: "Best within 2 days.",
    blurb: "Four hand-sculpted bean-paste flowers. Almost too pretty to eat.",
    description: "Nerikiri is the art form of wagashi: white bean paste coloured and shaped by hand into flowers of the season. Each one takes our pastry chef about fifteen minutes. Perfect with tea.",
  },
  {
    slug: "warabi-mochi", name: "Warabi Mochi", jp: "わらび餅", cat: "wagashi", sizes: one(7), photo: "1783311388363-ba5614b9184b", ink: "kinako",
    tags: ["Vegan", "Gluten-free"], allergens: "Soy.", keeps: "Eat within 3 hours.",
    blurb: "Wobbly bracken-starch jelly with kinako and dark syrup.",
    description: "Not technically mochi, but just as squishy: cool, trembling bracken-starch jelly cubes under a snowfall of kinako, with kuromitsu syrup poured at the table.",
  },
  {
    slug: "ichigo-soft-serve", name: "Ichigo Mochi Soft Serve", jp: "いちごソフト", cat: "sips", sizes: one(6.5), photo: "1714890441522-9d930e6fbbb0", ink: "strawberry",
    tags: ["Vegetarian"], allergens: "Milk, wheat (cone).", keeps: "Eat right now.",
    blurb: "Milk soft serve wrapped in a mochi sheet, topped with a strawberry.",
    description: "Hokkaido-style milk soft serve, wrapped in a thin blanket of fresh mochi and crowned with a strawberry. Summer only — when it's gone, it's gone.",
  },
  {
    slug: "matcha-latte", name: "Matcha Latte", jp: "抹茶ラテ", cat: "sips", sizes: [{ label: "Regular", price: 5.5 }, { label: "Large", price: 6.5 }], option: { label: "Milk", values: ["Oat", "Whole", "Soy"] }, photo: "1515823064-d6e0c04616a7", ink: "matcha",
    tags: ["Vegan option"], allergens: "Depends on milk.", keeps: "Drink warm.",
    blurb: "Whisked to order with ceremonial Uji matcha.",
    description: "We whisk every cup by hand with ceremonial-grade matcha from a family farm in Uji, then pour over steamed milk. Lightly sweet unless you ask us otherwise.",
  },
  {
    slug: "ceremonial-matcha", name: "Ceremonial Matcha, 30 g", jp: "抹茶", cat: "sips", sizes: one(24), photo: "1631308491952-040f80133535", ink: "matcha",
    tags: ["Vegan"], allergens: "None.", keeps: "Use within 2 months of opening.",
    blurb: "The same first-flush Uji matcha we use on bar, to whisk at home.",
    description: "Stone-ground first-flush tencha from Uji, vivid green and naturally sweet. Enough for about fifteen bowls. Sealed in a resealable tin with a little whisking guide.",
  },
  {
    slug: "gift-box", name: "Mochi Gift Box of 6", jp: "ギフトボックス", cat: "gifts", sizes: one(24), photo: "1744722974814-bd747a147904", ink: "strawberry", tag: "Ready to gift",
    tags: ["Gluten-free"], allergens: "Varies by flavour.", keeps: "Best within 24 h.",
    blurb: "Six of our favourites, in a pink box with a hand-tied ribbon.",
    description: "Our chefs' pick of six daifuku in a pastel box with a note card. Want to choose every flavour yourself? Use the box builder — it's very satisfying.",
  },
];

export const PRODUCTS: Product[] = LIST.map((p, i) => ({ ...p, no: 1 + i }));
export const getProduct = (slug: string) => PRODUCTS.find((p) => p.slug === slug);
export const fromPrice = (p: Product) => Math.min(...p.sizes.map((s) => s.price));
export const catLabel = (c: Cat) => CATS.find((x) => x.id === c)?.label ?? c;
export const inkOf = (n: InkName) => INK[n];
export const related = (p: Product, n = 4) => {
  const same = PRODUCTS.filter((x) => x.slug !== p.slug && x.cat === p.cat);
  const rest = PRODUCTS.filter((x) => x.slug !== p.slug && x.cat !== p.cat);
  return [...same, ...rest].slice(0, n);
};

/* ---------- Box builder flavours ---------- */
export const FLAVOURS = [
  { id: "strawberry", name: "Strawberry", jp: "いちご", body: "#ffe1e8", dust: "#f4a6b8", dot: "#e2566f" },
  { id: "matcha", name: "Matcha", jp: "抹茶", body: "#c9e0ad", dust: "#9cbf7a", dot: "#5f8a4a" },
  { id: "sesame", name: "Black sesame", jp: "黒ごま", body: "#6a5d60", dust: "#4b4043", dot: "#2a2224" },
  { id: "kinako", name: "Kinako", jp: "きなこ", body: "#f0d7ad", dust: "#e3c08d", dot: "#b58a4f" },
  { id: "shiro", name: "Classic", jp: "白", body: "#fffaf3", dust: "#efe5d8", dot: "#c9b9a6" },
  { id: "cocoa", name: "Chocolate", jp: "チョコ", body: "#a77a62", dust: "#8a5a44", dot: "#5a3626" },
  { id: "yuzu", name: "Yuzu", jp: "ゆず", body: "#fbe9a3", dust: "#f6d56b", dot: "#d6a91d" },
  { id: "ube", name: "Ube", jp: "紅芋", body: "#e2d6f5", dust: "#c9b6e8", dot: "#8f6cc6" },
] as const;
export type FlavourId = (typeof FLAVOURS)[number]["id"];
export const BOX_SIZES = [
  { n: 6, price: 24, label: "Box of 6" },
  { n: 12, price: 44, label: "Box of 12" },
] as const;
export const BOX_SLUG = "build-a-box";
export const boxPhoto = PRODUCTS.find((p) => p.slug === "gift-box")!.photo;
export const tint = (p: Product) => INK[p.ink];
