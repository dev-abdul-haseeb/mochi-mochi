import type { MetadataRoute } from "next";
import { PRODUCTS } from "@/lib/products";

import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = [
    { p: "/", pr: 1 },
    { p: "/menu/", pr: 0.9 },
    { p: "/build-a-box/", pr: 0.9 },
    { p: "/visit/", pr: 0.7 },
    { p: "/story/", pr: 0.5 },
    { p: "/faq/", pr: 0.5 },
  ].map(({ p, pr }) => ({ url: `${SITE_URL}${p}`, lastModified: now, changeFrequency: "weekly" as const, priority: pr }));
  return [
    ...pages,
    ...PRODUCTS.map((p) => ({ url: `${SITE_URL}/menu/${p.slug}/`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.8 })),
  ];
}
