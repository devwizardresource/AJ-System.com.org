import type { MetadataRoute } from "next";
import { asset } from "@/lib/asset";
import { SITE } from "@/lib/site";

// Required for `output: "export"`: emitted as a static /manifest.webmanifest at build time.
export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE.name} — Tecnología, equipos y software para empresas`,
    short_name: SITE.name,
    description: SITE.description,
    lang: "es-CO",
    dir: "ltr",
    start_url: asset("/"),
    scope: asset("/"),
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#3845c4",
    categories: ["business", "productivity"],
    // 8-bit palette PNGs. The maskable icon keeps the logo inside the 80% safe zone on a full-bleed navy background.
    icons: [
      { src: asset("/icon-192.png"), sizes: "192x192", type: "image/png", purpose: "any" },
      { src: asset("/icon.png"), sizes: "512x512", type: "image/png", purpose: "any" },
      { src: asset("/icon-maskable-512.png"), sizes: "512x512", type: "image/png", purpose: "maskable" },
      { src: asset("/apple-icon.png"), sizes: "180x180", type: "image/png" },
    ],
  };
}
