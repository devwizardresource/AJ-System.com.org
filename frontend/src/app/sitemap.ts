import type { MetadataRoute } from "next";
import { LEGAL_UPDATED_ISO } from "@/components/legal/dates";
import { NEWS } from "@/content/news";
import { SERVICES } from "@/content/services";
import { LEGAL_LINKS, SITE } from "@/lib/site";

// Required for `output: "export"`: emitted as a static /sitemap.xml at build time.
export const dynamic = "force-static";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const ORIGIN = SITE.url.replace(/\/+$/, "");

/** Absolute URL including the optional basePath (GitHub Pages) */
function abs(path: string) {
  return `${ORIGIN}${BASE_PATH}${path}`;
}

export default function sitemap(): MetadataRoute.Sitemap {
  // Site launch / last content update; newer articles push it forward automatically
  const newest = NEWS.reduce((max, n) => (n.date > max ? n.date : max), "2026-12-14");
  const siteUpdated = new Date(`${newest}T12:00:00Z`);

  const core: MetadataRoute.Sitemap = [
    { url: abs("/"), lastModified: siteUpdated, changeFrequency: "weekly", priority: 1 },
    { url: abs("/nosotros/"), lastModified: siteUpdated, changeFrequency: "monthly", priority: 0.8 },
    { url: abs("/servicios/"), lastModified: siteUpdated, changeFrequency: "monthly", priority: 0.9 },
    { url: abs("/contacto/"), lastModified: siteUpdated, changeFrequency: "yearly", priority: 0.8 },
    { url: abs("/novedades/"), lastModified: siteUpdated, changeFrequency: "weekly", priority: 0.7 },
  ];

  const services: MetadataRoute.Sitemap = SERVICES.map((s) => ({
    url: abs(`/servicios/${s.slug}/`),
    lastModified: siteUpdated,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const news: MetadataRoute.Sitemap = NEWS.map((n) => ({
    url: abs(`/novedades/${n.slug}/`),
    lastModified: new Date(`${n.date}T12:00:00Z`),
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  const legal: MetadataRoute.Sitemap = LEGAL_LINKS.map((l) => ({
    url: abs(l.href),
    lastModified: new Date(`${LEGAL_UPDATED_ISO}T12:00:00Z`),
    changeFrequency: "yearly",
    priority: 0.3,
  }));

  return [...core, ...services, ...news, ...legal];
}
