import type { Metadata, Viewport } from "next";
import { Fredoka, Nunito, Zen_Maru_Gothic } from "next/font/google";
import { Footer, Nav, Providers, Toast } from "@/components/Layout";
import CartDrawer from "@/components/CartDrawer";
import JsonLd from "@/components/JsonLd";
import { CONTACT_EMAIL, OG, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";
import "./pages.css";

// Fredoka: a round, bubbly display face that feels as soft as the mochi
const display = Fredoka({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = Nunito({ subsets: ["latin"], variable: "--font-body", display: "swap" });
// Japanese glyphs come from the font's unicode-range files; only the Latin subset is preloaded.
const jp = Zen_Maru_Gothic({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-jp", display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Mochi Mochi — Hand-Made Japanese Mochi & Daifuku, Pounded Daily", template: "%s | Mochi Mochi" },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: ["mochi", "daifuku", "strawberry daifuku", "japanese dessert shop", "dango", "wagashi", "mochi gift box", "matcha", "fresh mochi delivery"],
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  category: "food & drink",
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: SITE_NAME, locale: "en_US", url: "/", title: "Mochi Mochi — soft, squishy, made this morning", description: SITE_DESCRIPTION, images: [OG] },
  twitter: { card: "summary_large_image", title: "Mochi Mochi — soft, squishy, made this morning", description: SITE_DESCRIPTION, images: [OG.url] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#fff6ec", colorScheme: "light" };

const orgLd = [
  { "@context": "https://schema.org", "@type": "Bakery", name: SITE_NAME, url: SITE_URL, logo: `${SITE_URL}/icon.svg`, email: CONTACT_EMAIL, description: SITE_DESCRIPTION, servesCuisine: "Japanese desserts", priceRange: "$" },
  { "@context": "https://schema.org", "@type": "WebSite", name: SITE_NAME, url: SITE_URL },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${jp.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Providers>
          <Nav />
          <main id="main">{children}</main>
          <Footer />
          <CartDrawer />
          <Toast />
        </Providers>
        <JsonLd data={orgLd} />
      </body>
    </html>
  );
}
