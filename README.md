# Mochi Mochi — hand-made Japanese mochi

A Japanese dessert shop site in a squishy clay style: no hard outlines, every surface a soft, inflated pastel pillow with a glossy highlight and a gentle shadow. It uses the rounded Fredoka typeface, Japanese labels and falling sakura petals.

**Stack:** Next.js 15 (App Router, static export) · React 19 · TypeScript · Motion · Lenis

## Run it

```bash
npm install
npm run dev      # http://localhost:5176
npm run build    # static site in out/
```

## Pages

- **Home:** a minimal hero with falling petals and a hopping mochi mascot, today's tray, a draggable "give it a squish" mochi, a box teaser, how it's made, menu categories, shops, reviews and a newsletter
- **Menu:** `/menu/`. Categories sit on a dango skewer. The 19 sweets are round dishes on plates in a bento grid, with dietary and sort toggles.
- **Product pages:** `/menu/[slug]/`, with pack size, filling or milk options, allergens and keeping notes
- **Build a box:** `/build-a-box/`. Choose 6 or 12, then tap or drag flavours into the box. Each mochi drops in with a squish, and the lid closes with a ribbon and goes into your bag.
- **Visit:** `/visit/`, two shops with a live "open now" badge
- **Our story and FAQ:** `/story/`, `/faq/`
- **Bag and checkout:** `/cart/`, `/checkout/`. You can choose pickup or delivery. The checkout is a demo: no payment is taken.

## SEO

Every page has its own title, description, canonical URL and Open Graph image. JSON-LD covers Bakery, WebSite, Product (with the Japanese name), BreadcrumbList, ItemList and FAQPage. There is also a sitemap, `robots.txt` and a web manifest.

> Before you deploy, change `SITE_URL` in `src/lib/site.ts`. It is currently a placeholder domain.

Photos come from Unsplash and are self-hosted in `public/images/`.
