/**
 * Prefix a /public asset path with the configured basePath.
 * next/link adds basePath automatically, but <img>, <video>, next/image `src`
 * and CSS url() do NOT — always wrap public paths with `asset()`.
 */
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset(path: string): string {
  if (/^(https?:)?\/\//.test(path) || path.startsWith("data:")) return path;
  return `${BASE}${path.startsWith("/") ? path : `/${path}`}`;
}

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}
