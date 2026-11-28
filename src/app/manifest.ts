import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Mochi Mochi",
    short_name: "Mochi Mochi",
    description: "Hand-made Japanese mochi, pounded fresh every morning.",
    start_url: "/",
    display: "standalone",
    background_color: "#fff6ec",
    theme_color: "#f4a6b8",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
