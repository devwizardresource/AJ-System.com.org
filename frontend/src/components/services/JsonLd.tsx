import { asset } from "@/lib/asset";
import { jsonLdString } from "@/lib/jsonld";
import { SITE } from "@/lib/site";

/** Absolute URL for JSON-LD (site origin + basePath + path). */
export function absoluteUrl(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  return `${SITE.url.replace(/\/$/, "")}${asset(path)}`;
}

/** Renders a schema.org JSON-LD block (safe against `</script>` injection). */
export default function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: jsonLdString(data) }}
    />
  );
}
