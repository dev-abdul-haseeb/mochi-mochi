import { PHOTOS } from "./site";

export const STEPS = [
  { n: "01", jp: "つく", title: "Pounded", text: "Steamed mochigome rice goes into a wooden usu and gets pounded about four hundred times, until it's glossy, stretchy and smooth.", photo: PHOTOS.pounding, alt: "A baker swinging a wooden mallet to pound mochi" },
  { n: "02", jp: "つつむ", title: "Wrapped", text: "While it's still warm we pinch off little pieces and wrap each filling by hand — strawberries, bean paste, ganache, cream.", photo: PHOTOS.shaping, alt: "Chopsticks lifting pastel wagashi from a plate" },
  { n: "03", jp: "めしあがれ", title: "Eaten today", text: "Mochi goes firm in the fridge, so we make just enough each morning and you eat it on the day. That's the whole secret.", photo: PHOTOS.syrup, alt: "Dark syrup poured over wobbly warabi mochi" },
];

export const SHOPS = [
  {
    slug: "maple-street", name: "Maple Street", kind: "Dessert shop & tea bar", address: "21 Maple Street", photo: PHOTOS.shopCorner,
    hours: { weekdays: [9, 19], weekend: [9, 20] } as Record<"weekdays" | "weekend", [number, number]>,
    features: ["Seated tea bar", "Taiyaki grill", "Mochi-pounding demos on Saturdays"],
    blurb: "Our first shop, on a sunny corner. Watch the pounding through the window and stay for matcha.",
  },
  {
    slug: "garden-teahouse", name: "Garden Teahouse", kind: "Teahouse & wagashi counter", address: "The Old Garden, Willow Lane", photo: PHOTOS.teaHouse,
    hours: { weekdays: [10, 17], weekend: [9, 18] } as Record<"weekdays" | "weekend", [number, number]>,
    features: ["Nerikiri workshops", "Garden seating", "Seasonal tea ceremony"],
    blurb: "A tiny wooden teahouse in the old garden. Quiet, leafy, and the best place for nerikiri.",
  },
];

export const REVIEWS = [
  { name: "Aiko T.", where: "Maple Street regular", text: "The strawberry daifuku is exactly like the ones my grandmother bought in Kyoto. I come every Saturday for the pounding demo.", product: "Strawberry Daifuku" },
  { name: "Sam W.", where: "Verified order", text: "Built a box of twelve for my sister's birthday. Every flavour was labelled and the box looked like a present before I'd even wrapped it.", product: "Build-a-box" },
  { name: "Leila M.", where: "Garden Teahouse", text: "The nerikiri flowers are tiny works of art. I almost felt bad eating them. Almost.", product: "Nerikiri Set" },
];

export const TIMELINE = [
  { year: "2019", text: "Haru starts pounding mochi in a shared kitchen and sells out at the Sunday market by 10 a.m." },
  { year: "2020", text: "Mochi boxes go out by bike during lockdown. The pink box becomes a thing." },
  { year: "2022", text: "Maple Street opens with a window onto the pounding table." },
  { year: "2024", text: "The Garden Teahouse opens for wagashi and tea." },
  { year: "2026", text: "About 1,200 mochi a day, still pounded by hand every morning." },
];

export const VALUES = [
  { jp: "今日", title: "Made today", text: "Mochi is best within hours. We pound every morning and never sell yesterday's." },
  { jp: "手", title: "By hand", text: "Every daifuku is wrapped by hand, every nerikiri sculpted by one of our three wagashi chefs." },
  { jp: "米", title: "Real ingredients", text: "Japanese mochigome rice, Hokkaido azuki beans, Uji matcha. No preservatives, ever." },
];

export const FAQS = [
  {
    id: "orders", group: "Orders & delivery",
    items: [
      { q: "Do you deliver?", a: "Yes — same-day local delivery for orders before 11 a.m., and next-day chilled shipping nationwide. Shipping is $7, free over $45." },
      { q: "Can I order for pickup?", a: "Of course. Choose a shop at checkout and your box will be ready from 10 a.m." },
      { q: "Do you do large orders for parties and weddings?", a: "We love those. Send us an email at least a week ahead and we'll build a custom box for you." },
    ],
  },
  {
    id: "freshness", group: "Freshness & storage",
    items: [
      { q: "How long does mochi last?", a: "Mochi is at its best on the day it's made. Most daifuku keep 24 hours at room temperature; anything with cream should be chilled." },
      { q: "Should I put mochi in the fridge?", a: "Only if it has cream or ganache. The fridge makes plain mochi firm — if it does go hard, ten minutes at room temperature brings it back." },
    ],
  },
  {
    id: "dietary", group: "Dietary & allergens",
    items: [
      { q: "Is mochi gluten-free?", a: "Our mochi is made from glutinous rice, which despite the name contains no gluten. Our baked sweets (dorayaki, taiyaki) do contain wheat." },
      { q: "Is it vegan?", a: "Most of our mochi, dango and wagashi are vegan. Each product page lists exactly what's inside." },
      { q: "Is mochi safe for children?", a: "Mochi is very chewy. Please cut it into small pieces for young children and the elderly, and eat slowly." },
    ],
  },
  {
    id: "boxes", group: "Gift boxes",
    items: [
      { q: "Can I add a message?", a: "Yes — every box comes with a handwritten note card. Add your message at checkout." },
      { q: "Can I choose every flavour?", a: "That's what the box builder is for. Pick six or twelve and we'll pack them exactly how you arranged them." },
    ],
  },
];
