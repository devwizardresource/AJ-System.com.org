import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

// Required for `output: "export"`: emitted as a static /robots.txt at build time.
export const dynamic = "force-static";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const ORIGIN = SITE.url.replace(/\/+$/, "");

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${ORIGIN}${BASE_PATH}/sitemap.xml`,
    host: ORIGIN,
  };
}
