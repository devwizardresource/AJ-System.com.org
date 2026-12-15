import type { Metadata } from "next";
import { asset } from "./asset";
import { SITE } from "./site";

/**
 * Per-page metadata with basePath-safe canonical + og:url (metadataBase is
 * origin-only, so paths MUST go through asset()). SITE.url must stay origin-only.
 *
 * Usage: export const metadata = pageMeta({ path: "/contacto/", title: "Contacto", description: "…" });
 */
export function pageMeta({
  path,
  title,
  description,
  image,
  imageAlt,
  type = "website",
  keywords,
  publishedTime,
}: {
  path: string;
  /** Page title without the " | AJ System" suffix (the layout template adds it) */
  title: string;
  description: string;
  /** Public path (e.g. "/media/photos/x.webp") or already-prefixed URL; must be landscape. Defaults to /og-image.jpg */
  image?: { url: string; width: number; height: number };
  imageAlt?: string;
  type?: "website" | "article";
  keywords?: string[];
  publishedTime?: string;
}): Metadata {
  const url = asset(path);
  const img = image ?? { url: asset("/og-image.jpg"), width: 1200, height: 630 };
  const fullTitle = `${title} | ${SITE.name}`;
  return {
    title,
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      type,
      locale: SITE.locale,
      siteName: SITE.name,
      url,
      title: fullTitle,
      description,
      images: [{ ...img, alt: imageAlt ?? SITE.name }],
      ...(type === "article" && publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [img.url],
    },
  };
}

/**
 * OG image for a real photo: only landscape photos are used (summary_large_image
 * crops portraits badly); portrait ones fall back to the branded /og-image.jpg.
 */
export function ogPhoto(p: { slug: string; w: number; h: number }) {
  if (p.w > p.h) return { url: asset(`/media/photos/${p.slug}.webp`), width: p.w, height: p.h };
  return { url: asset("/og-image.jpg"), width: 1200, height: 630 };
}
